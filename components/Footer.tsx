import { email, github, linkedin, name, phone, phoneHref, role } from '@/lib/profile'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-dark-800">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:justify-between sm:px-6">
        <div>
          <p className="text-dark-300">{name}, {role}</p>
          <p className="mt-1 text-dark-500">Wroclaw, Poland. Remote, B2B.</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-dark-400">
          <a href={`mailto:${email}`} className="link-hover transition hover:text-white">{email}</a>
          <a href={phoneHref} className="link-hover transition hover:text-white">{phone}</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link-hover transition hover:text-white">LinkedIn</a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="link-hover transition hover:text-white">GitHub</a>
        </div>
      </div>
      <p className="mx-auto max-w-5xl px-4 pb-8 text-xs text-dark-600 sm:px-6">
        Sample docs and code on this site are written for public practice apps. They are not client work.
      </p>
    </footer>
  )
}
