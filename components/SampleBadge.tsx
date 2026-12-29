export default function SampleBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs text-amber-300">
      {children}
    </span>
  )
}
