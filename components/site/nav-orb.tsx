export function NavOrb() {
  return (
    <span
      className="relative flex h-4 w-4 shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full bg-[#8B3DFF]/65 blur-[5px]" />
      <span className="relative h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#DFACFF_0%,#AA4AF8_34%,#7C32F2_68%,#4E26C4_100%)] shadow-[0_0_13px_rgba(148,68,248,0.96)]" />
    </span>
  )
}
