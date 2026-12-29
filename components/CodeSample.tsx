import SampleBadge from '@/components/SampleBadge'

type Props = {
  title: string
  file: string
  lang: string
  code: string
  run?: string
}

export default function CodeSample({ title, file, lang, code, run }: Props) {
  return (
    <figure className="panel overflow-hidden">
      <figcaption className="flex flex-wrap items-start justify-between gap-3 border-b border-dark-800 px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="mt-0.5 break-all font-mono text-xs text-dark-500">{file}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-dark-500">{lang}</span>
          <SampleBadge>sample</SampleBadge>
        </div>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto bg-dark-950/60 p-4 font-mono text-[13px] leading-relaxed text-dark-200">
        <code>{code.trim()}</code>
      </pre>
      {run && (
        <p className="border-t border-dark-800 px-4 py-2.5 text-xs text-dark-500">
          run: <code className="break-all font-mono text-dark-300">{run}</code>
        </p>
      )}
    </figure>
  )
}
