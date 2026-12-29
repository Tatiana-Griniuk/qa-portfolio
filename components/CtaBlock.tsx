import Link from 'next/link'

export const cvs = [
  { href: '/cv/tatiana-griniuk-qa-manual.pdf', label: 'CV Manual QA (PDF)' },
  { href: '/cv/tatiana-griniuk-qa-automation.pdf', label: 'CV Automation (PDF)' },
]

export function CtaButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/#contact" className="rounded-lg bg-primary-500 px-5 py-2.5 font-medium text-white transition hover:bg-primary-600">
        Contact me
      </Link>
      {cvs.map(cv => (
        <a
          key={cv.href}
          href={cv.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-dark-700 px-5 py-2.5 font-medium text-dark-200 transition hover:border-dark-500"
        >
          {cv.label}
        </a>
      ))}
    </div>
  )
}

export default function CtaBlock({ title, text }: { title: string, text: string }) {
  return (
    <section className="panel mt-20 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-2 max-w-2xl text-dark-300">{text}</p>
      <div className="mt-6">
        <CtaButtons />
      </div>
    </section>
  )
}
