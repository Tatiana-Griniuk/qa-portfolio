export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(item => (
        <li key={item} className="rounded-md border border-dark-800 bg-dark-900 px-2.5 py-1 text-xs text-dark-300">
          {item}
        </li>
      ))}
    </ul>
  )
}
