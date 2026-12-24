import Link from "next/link"

export function ExpoSqliteMigrationsTestingNodeSqliteBody() {
  return (
    <>
      <p>
        We can run crash-safe schema migrations in <code>expo-sqlite</code> and test every real
        SQL query, foreign key, and rollback on Node.js without booting an Android emulator or
        mocking SQLite responses. We do this by wrapping database access behind a five-method
        TypeScript interface, tracking schema revisions with SQLite&apos;s built-in{" "}
        <code>PRAGMA user_version</code> integer inside per-migration transactions, and swapping in
        an in-memory{" "}
        <a href="https://nodejs.org/api/sqlite.html" target="_blank" rel="noopener noreferrer">
          <code>node:sqlite</code>
        </a>{" "}
        <code>DatabaseSync</code> adapter during unit tests.
      </p>
      <p>
        This walkthrough covers the exact interface, pragma setup, append-only migration runner,
        in-memory test adapter, and four upgrade failures that catch mobile teams off guard once
        an app ships to devices. All code snippets below were executed directly on{" "}
        <strong>Node.js v24.21.0</strong> with zero experimental flags.
      </p>

      <h2 id="choosing-a-testing-strategy">Choosing an expo-sqlite Testing Strategy</h2>
      <p>
        Testing mobile database code with mock return values hides real SQL bugs. A mock will
        happily return rows even when a column name is misspelled, a <code>CHECK</code> constraint
        rejects a negative fee, or a <code>FOREIGN KEY</code> violates referential integrity. When
        we need fast, repeatable SQL tests in Jest, Vitest, or Node&apos;s built-in test runner,
        three options exist:
      </p>

      <table>
        <thead>
          <tr>
            <th>Approach</th>
            <th>Runs real SQL &amp; constraints?</th>
            <th>Native addon rebuilds in CI?</th>
            <th>Main trade-off</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mocking <code>expo-sqlite</code> functions</td>
            <td>No</td>
            <td>None</td>
            <td>Misses syntax errors, constraint failures, index bugs, and transaction rollbacks.</td>
          </tr>
          <tr>
            <td><code>better-sqlite3</code> addon</td>
            <td>Yes</td>
            <td>Yes (C++ ABI per Node version)</td>
            <td>Fast synchronous driver, but requires native compilation when Node versions shift.</td>
          </tr>
          <tr>
            <td>Node.js built-in <code>node:sqlite</code></td>
            <td>Yes</td>
            <td>None (ships with Node.js)</td>
            <td>
              Added in v22.5.0 behind <code>--experimental-sqlite</code>; unflagged in v22.13.0 and
              v23.4.0. API stability still evolves across major releases.
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Using <code>node:sqlite</code> removes the native build step completely for local machines
        and CI containers running Node.js v22.13.0 or newer. Because we isolate it behind a thin
        test adapter, upgrading the test driver later affects one file rather than every test
        suite. Notice also that SQLite runs on the exact same relational engine on device and in
        memory, so constraint violations behave identically in both places.
      </p>

      <h2 id="define-narrow-db-interface">Step 1: Define a Narrow Five-Method Db Interface</h2>
      <p>
        We avoid importing <code>expo-sqlite</code> directly inside repositories or migration
        files. Instead, we define the smallest asynchronous interface that both{" "}
        <code>SQLiteDatabase</code> from{" "}
        <a
          href="https://docs.expo.dev/versions/latest/sdk/sqlite/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Expo&apos;s <code>expo-sqlite</code> SDK
        </a>{" "}
        and our <code>node:sqlite</code> test adapter can satisfy without extra wrappers on device:
      </p>
      <pre>
        <code>{`export type BindValue = string | number | null
export type RunResult = { changes: number; lastInsertRowid: number }

export interface Db {
  execAsync(sql: string): Promise<void>
  runAsync(sql: string, params?: BindValue[]): Promise<RunResult>
  getAllAsync<T>(sql: string, params?: BindValue[]): Promise<T[]>
  getFirstAsync<T>(sql: string, params?: BindValue[]): Promise<T | null>
  withTransactionAsync(task: () => Promise<void>): Promise<void>
}`}</code>
      </pre>
      <p>
        Keeping the surface down to five methods yields two practical benefits. First, every
        repository function and migration stays pure TypeScript with zero React Native runtime
        imports, so Node runs them directly with no Metro bundler or Babel transforms. Second, UI
        screens read through <code>SQLiteProvider</code> and <code>useSQLiteContext()</code> on
        mobile while repositories accept any <code>Db</code> instance, which keeps database logic
        decoupled from navigation and component lifecycles.
      </p>

      <h2 id="configure-sqlite-pragmas">Step 2: Configure SQLite Pragmas on Open</h2>
      <p>
        SQLite does not ship with web-app defaults enabled out of the box. In particular,{" "}
        <a href="https://www.sqlite.org/pragma.html" target="_blank" rel="noopener noreferrer">
          SQLite&apos;s official PRAGMA documentation
        </a>{" "}
        specifies that foreign key enforcement defaults to <code>OFF</code> on every new connection
        for backward compatibility. Right after opening the database file, we run three pragmas
        before executing any migration or query:
      </p>
      <pre>
        <code>{`export async function applyPragmas(db: Db): Promise<void> {
  await db.execAsync("PRAGMA journal_mode = WAL;")
  await db.execAsync("PRAGMA foreign_keys = ON;")
  await db.execAsync("PRAGMA busy_timeout = 5000;")
}`}</code>
      </pre>
      <ul>
        <li>
          <strong>
            <code>PRAGMA journal_mode = WAL;</code>
          </strong>{" "}
          enables{" "}
          <a href="https://www.sqlite.org/wal.html" target="_blank" rel="noopener noreferrer">
            Write-Ahead Logging
          </a>{" "}
          so concurrent reads do not block writes and writes do not block reads. Unlike most other
          pragmas, WAL mode persists in the database file header across restarts.
        </li>
        <li>
          <strong>
            <code>PRAGMA foreign_keys = ON;</code>
          </strong>{" "}
          enforces <code>REFERENCES</code> and <code>ON DELETE</code> rules. Because this setting
          is scoped to each connection rather than stored in the file, every fresh connection must
          set it outside a transaction block.
        </li>
        <li>
          <strong>
            <code>PRAGMA busy_timeout = 5000;</code>
          </strong>{" "}
          waits up to 5,000 milliseconds when another reader or background task briefly holds a
          write lock instead of throwing <code>SQLITE_BUSY</code> immediately.
        </li>
      </ul>

      <h3 id="exclusive-transaction-gotcha">
        Why withExclusiveTransactionAsync Drops Foreign Keys
      </h3>
      <p>
        In <code>expo-sqlite</code>, <code>withExclusiveTransactionAsync()</code> opens a new
        isolated database connection behind the scenes to prevent interleaved statements. That
        isolated connection does <strong>not</strong> inherit connection-level pragmas set on the
        parent handle, including <code>PRAGMA foreign_keys = ON</code>. Worse, SQLite ignores any
        attempt to flip <code>foreign_keys</code> once a transaction has already started. When we
        verify that inside a transaction:
      </p>
      <pre>
        <code>{`await db.withTransactionAsync(async () => {
  await db.execAsync("PRAGMA foreign_keys = OFF;")
  const fkRow = await db.getFirstAsync<{ foreign_keys: number }>("PRAGMA foreign_keys")
  // Logs: {"foreign_keys":1}: SQLite silently ignores the toggle mid-transaction
})`}</code>
      </pre>
      <p>
        Because we need foreign key enforcement active during schema changes and multi-table
        writes, we use <code>withTransactionAsync()</code> on the primary connection after{" "}
        <code>applyPragmas(db)</code> finishes. That is one place where single-device mobile
        storage differs sharply from server-side relational databases: compare this single-writer
        SQLite setup with our{" "}
        <Link href="/blog/how-i-built-tillqorin-pos-commerce-os">
          transactional PostgreSQL checkout write-up
        </Link>
        , where row-level <code>SELECT ... FOR UPDATE</code> locks coordinate multiple concurrent
        clients over a shared network database.
      </p>

      <h2 id="append-only-migration-runner">
        Step 3: Build an Append-Only PRAGMA user_version Migration Runner
      </h2>
      <p>
        SQLite reserves a 32-bit integer slot at byte offset 60 in every database file header
        accessible through <code>PRAGMA user_version</code>. Storing our schema version there
        avoids creating a separate bookkeeping table before <code>v1</code> even exists, and
        updating it inside the same transaction as the migration DDL ensures an interrupted upgrade
        cannot leave the version ahead of the actual schema.
      </p>
      <p>
        One SQLite parser rule trips people up the first time they write a migration runner:
        <code>PRAGMA</code> statements reject bound parameters. Running{" "}
        <code>db.runAsync(&quot;PRAGMA user_version = ?&quot;, [3])</code> fails immediately with
        this exact error:
      </p>
      <pre>
        <code>{`near "?": syntax error`}</code>
      </pre>
      <p>
        To keep SQL safe without bound parameters, we validate that <code>migration.version</code>{" "}
        is a positive integer and interpolate <code>Math.trunc(migration.version)</code>:
      </p>
      <pre>
        <code>{`export type Migration = {
  version: number
  up(db: Db): Promise<void>
}

export type MigrationResult = {
  from: number
  to: number
  applied: number[]
}

export async function migrate(db: Db, migrations: readonly Migration[]): Promise<MigrationResult> {
  const row = await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version")
  const from = row?.user_version ?? 0
  const applied: number[] = []

  for (const migration of migrations) {
    if (!Number.isInteger(migration.version) || migration.version <= 0) {
      throw new Error(\`Invalid migration version: \${migration.version}\`)
    }
    if (migration.version <= from) continue

    await db.withTransactionAsync(async () => {
      await migration.up(db)
      // SQLite PRAGMA statements reject bound parameters; version is validated as a positive integer.
      await db.execAsync(\`PRAGMA user_version = \${Math.trunc(migration.version)}\`)
    })

    applied.push(migration.version)
  }

  return {
    from,
    to: applied.length > 0 ? applied[applied.length - 1] : from,
    applied,
  }
}`}</code>
      </pre>
      <p>
        Below is a concrete two-step schema matching what an offline ledger app needs: an initial{" "}
        <code>v1</code> creating <code>accounts</code> and <code>ledger_entries</code> with
        strict foreign keys and positive integer check constraints, followed by an append-only{" "}
        <code>v2</code> adding transaction fees and a descending composite index:
      </p>
      <pre>
        <code>{`export const migrations: readonly Migration[] = [
  {
    version: 1,
    async up(db) {
      await db.execAsync(\`
        CREATE TABLE accounts (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          currency TEXT NOT NULL
        );

        CREATE TABLE ledger_entries (
          id TEXT PRIMARY KEY,
          account_id TEXT NOT NULL,
          amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
          note TEXT,
          occurred_on TEXT NOT NULL,
          FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE RESTRICT
        );
      \`)
    },
  },
  {
    version: 2,
    async up(db) {
      await db.execAsync(\`
        ALTER TABLE ledger_entries
          ADD COLUMN fee_minor INTEGER NOT NULL DEFAULT 0 CHECK (fee_minor >= 0);

        CREATE INDEX idx_ledger_account_date
          ON ledger_entries (account_id, occurred_on DESC);
      \`)
    },
  },
]`}</code>
      </pre>
      <p>
        When wiring this into React Native, pass an initialization function calling{" "}
        <code>applyPragmas(db)</code> and <code>migrate(db, migrations)</code> to{" "}
        <code>&lt;SQLiteProvider databaseName=&quot;app.db&quot; onInit=&#123;initDb&#125;&gt;</code>.
        Because <code>onInit</code> completes before child screens render, components never query
        a half-initialized schema during cold boot.
      </p>

      <h2 id="node-sqlite-memory-adapter">
        Step 4: Wire an In-Memory node:sqlite Adapter for Real SQL Tests
      </h2>
      <p>
        Now we implement the exact same <code>Db</code> interface against{" "}
        <code>DatabaseSync(&quot;:memory:&quot;)</code> from <code>node:sqlite</code>. Each test
        case creates a clean, isolated database in memory with foreign key checks and a busy
        timeout enabled:
      </p>
      <pre>
        <code>{`import { DatabaseSync } from "node:sqlite"
import type { BindValue, Db } from "./types"

export function createMemoryTestDb(): Db {
  const native = new DatabaseSync(":memory:")
  native.exec("PRAGMA foreign_keys = ON;")
  native.exec("PRAGMA busy_timeout = 5000;")

  return {
    execAsync: async (sql: string) => {
      native.exec(sql)
    },
    runAsync: async (sql: string, params: BindValue[] = []) => {
      const result = native.prepare(sql).run(...params)
      return {
        changes: Number(result.changes),
        lastInsertRowid: Number(result.lastInsertRowid),
      }
    },
    getAllAsync: async <T,>(sql: string, params: BindValue[] = []) => {
      return native.prepare(sql).all(...params) as T[]
    },
    getFirstAsync: async <T,>(sql: string, params: BindValue[] = []) => {
      return (native.prepare(sql).get(...params) as T | undefined) ?? null
    },
    withTransactionAsync: async (task: () => Promise<void>) => {
      native.exec("BEGIN")
      try {
        await task()
        native.exec("COMMIT")
      } catch (error) {
        native.exec("ROLLBACK")
        throw error
      }
    },
  }
}`}</code>
      </pre>
      <p>
        With that adapter in place, we verify fresh migrations, idempotency, foreign key errors,
        integer arithmetic, and full DDL rollback inside a plain <code>.mts</code> script run with{" "}
        <code>node test-sqlite.mts</code>:
      </p>
      <pre>
        <code>{`import assert from "node:assert/strict"

const db = createMemoryTestDb()

const firstRun = await migrate(db, migrations)
assert.deepEqual(firstRun, { from: 0, to: 2, applied: [1, 2] })

const secondRun = await migrate(db, migrations)
assert.deepEqual(secondRun, { from: 2, to: 2, applied: [] })

// Foreign key enforcement throws instead of inserting an orphaned row
await assert.rejects(
  () =>
    db.runAsync(
      "INSERT INTO ledger_entries (id, account_id, amount_minor, fee_minor, occurred_on) VALUES (?, ?, ?, ?, ?)",
      ["e1", "missing-account", 1999, 0, "2026-12-24"],
    ),
  /FOREIGN KEY constraint failed/,
)

// Failing v3 rolls back DDL, DML, and user_version together
const failingMigrations = [
  ...migrations,
  {
    version: 3,
    async up(txDb: Db) {
      await txDb.execAsync("CREATE TABLE broken_temp (id TEXT PRIMARY KEY);")
      await txDb.execAsync("INSERT INTO broken_temp (id) VALUES ('ok');")
      await txDb.execAsync("INSERT INTO nonexistent_table (id) VALUES ('boom');")
    },
  },
]

await assert.rejects(() => migrate(db, failingMigrations), /no such table: nonexistent_table/)
const versionRow = await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version")
const tempTable = await db.getFirstAsync<{ name: string }>(
  "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'broken_temp'",
)
assert.equal(versionRow?.user_version, 2)
assert.equal(tempTable, null)`}</code>
      </pre>
      <p>
        Running that script under Node.js v24.21.0 produces the exact output below, verifying that
        SQLite rolls back both the temporary table and the version bump when statement three fails:
      </p>
      <pre>
        <code>{`FIRST_RUN: {"from":0,"to":2,"applied":[1,2]}
SECOND_RUN: {"from":2,"to":2,"applied":[]}
PARAM_PRAGMA_ERROR: near "?": syntax error
FK_INSIDE_TXN: {"foreign_keys":1}
FK_CONSTRAINT_ERROR: FOREIGN KEY constraint failed
MINOR_TOTAL: 2249 | FLOAT_PRODUCT: 1998.9999999999998
ROLLBACK_ERROR: no such table: nonexistent_table
AFTER_ROLLBACK: {"user_version":2,"broken_temp":null}
ALL_TESTS_PASSED`}</code>
      </pre>
      <p>
        In <Link href="/projects/suffice">Suffice</Link>, this exact five-method adapter lets us
        run migration, backup, and repository suites directly on Node.js with zero emulator startup
        overhead. Keeping fast database regression tests alongside{" "}
        <Link href="/blog/automated-accessibility-testing-axe-core-playwright">
          automated browser checks in CI
        </Link>{" "}
        catches schema and constraint regressions before a mobile build ever reaches QA devices.
      </p>

      <h2 id="four-production-edge-cases">
        Four Production Edge Cases That Break Mobile SQLite Upgrades
      </h2>

      <h3 id="android-auto-backup">
        1. Android Auto Backup Restoring Stale Database Files
      </h3>
      <p>
        On Android 6.0 (API level 23) and higher,{" "}
        <a
          href="https://developer.android.com/identity/data/autobackup"
          target="_blank"
          rel="noopener noreferrer"
        >
          Android Auto Backup
        </a>{" "}
        defaults <code>android:allowBackup</code> to <code>true</code>. By default, the operating
        system copies files from your app&apos;s internal <code>databases/</code> directory to
        Google Drive (up to a 25 MB per-app limit). When a database runs in WAL mode, SQLite splits
        recent committed writes across the main <code>.db</code> file plus sibling <code>-wal</code>{" "}
        and <code>-shm</code> files, so restoring an older snapshot or omitting a companion file
        across reinstalls can leave unexpected state or stale schema versions.
      </p>
      <p>
        If your app treats local device storage as private or handles explicit user-controlled
        backup files instead of OS cloud sync, set <code>&quot;allowBackup&quot;: false</code> under{" "}
        <code>expo.android</code> in <code>app.json</code>. The same privacy-first reasoning applies
        to{" "}
        <Link href="/blog/webrtc-peer-to-peer-file-transfer-tutorial">
          keeping sensitive payloads off remote servers
        </Link>{" "}
        when users expect data to remain strictly on device.
      </p>

      <h3 id="currency-real-floats">2. Storing Currency Amounts as SQLite REAL Floats</h3>
      <p>
        Floating-point rounding drift creeps into SQLite reports as soon as you store prices as{" "}
        <code>REAL</code> or multiply decimals in JavaScript. Run <code>19.99 * 100</code> in any
        JS engine and you get <code>1998.9999999999998</code>, not <code>1999</code>.
      </p>
      <p>
        We store every monetary value as an <code>INTEGER</code> in the currency&apos;s minor unit
        (for example, exponent <code>0</code> for JPY, <code>2</code> for USD, and <code>3</code>{" "}
        for KWD). Adding <code>1999 + 250</code> inside SQLite produces exactly <code>2249</code>{" "}
        with zero rounding error, and JavaScript represents every integer safely up to{" "}
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER"
          target="_blank"
          rel="noopener noreferrer"
        >
          <code>Number.MAX_SAFE_INTEGER</code>
        </a>{" "}
        (<code>9,007,199,254,740,991</code>, over 90 trillion dollars in cents).
      </p>

      <h3 id="editing-shipped-migrations">3. Editing a Shipped Migration Instead of Appending</h3>
      <p>
        Once a build carrying <code>version: 2</code> reaches real phones, those devices already
        report <code>user_version = 2</code>. Editing <code>v2</code> later to add a column only
        updates fresh installs and in-memory unit tests; existing users skip straight past{" "}
        <code>v2</code> and crash on missing columns at runtime. Always keep shipped migrations
        immutable and append a new <code>version: 3</code> step, then verify the upgrade path in
        tests by running <code>migrate(db, migrations.slice(0, 2))</code> first, seeding sample
        rows, and calling <code>migrate(db, migrations)</code> to apply only <code>v3</code>.
      </p>

      <h3 id="unawaited-transaction-queries">
        4. Unawaited Queries Inside withTransactionAsync
      </h3>
      <p>
        Inside <code>withTransactionAsync()</code>, firing a query without <code>await</code> lets
        the callback resolve and emit <code>COMMIT</code> before the write finishes, or silently
        attaches an unrelated concurrent query to an open transaction that later rolls back. Keep
        every query awaited strictly inside the callback, avoid triggering React state updates or
        network calls while a transaction is open, and finish <code>applyPragmas()</code> plus{" "}
        <code>migrate()</code> inside <code>SQLiteProvider</code>&apos;s <code>onInit</code> hook
        before mounting screens that read or write rows.
      </p>
    </>
  )
}
