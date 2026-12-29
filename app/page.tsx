import type { Metadata } from 'next'
import Link from 'next/link'
import { email, github, linkedin, name, phone, phoneHref } from '@/lib/profile'
import TypedRole from '@/components/TypedRole'
import ContactForm from '@/components/ContactForm'
import { CtaButtons, cvs } from '@/components/CtaBlock'

export const metadata: Metadata = {
  title: { absolute: 'Tatiana Griniuk - Senior QA Automation Engineer | Playwright, API, AI-powered QA' },
  description: 'Tatiana Griniuk, Senior QA Automation Engineer. Playwright, Pytest, API testing, AI-augmented QA. Manual and automated testing of web applications for US-based and international teams.',
}

const areas = [
  {
    href: '/manual',
    title: 'Manual QA',
    text: 'Test strategy, test plans, test cases, bug reports in Jira. Regression, smoke, E2E, UAT, exploratory, cross-browser on BrowserStack, API checks in Postman, SQL.',
    note: 'Sample test plan, test cases, bug report and traceability matrix for saucedemo.com',
  },
  {
    href: '/automation',
    title: 'Automation',
    text: 'Playwright, Pytest, Selenium WebDriver, Cypress, Appium for mobile web. Regression suites in CI: GitHub Actions, GitLab CI, Jenkins, Docker.',
    note: 'Sample Playwright and Pytest tests, an API test and a CI workflow',
  },
]

const facts = [
  ['Experience', '7+ years in IT, QA automation for web applications'],
  ['Focus', 'Playwright + Pytest, API testing (Postman, REST, GraphQL), AI-augmented QA'],
  ['Also work with', 'WooCommerce, Shopify, Magento 2, WordPress, Stripe'],
  ['Location', 'Wroclaw, Poland, working remotely'],
  ['Contract', 'B2B, VAT invoice'],
  ['Languages', 'English and Polish working, Russian native'],
  ['Process', 'Jira, Confluence, TestRail, Agile/Scrum'],
]

const contacts = [
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'Phone', value: phone, href: phoneHref },
  { label: 'LinkedIn', value: 'linkedin.com/in/tatiana-griniuk', href: linkedin, external: true },
  { label: 'GitHub', value: 'github.com/tatiana-griniuk', href: github, external: true },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="max-w-3xl pt-16 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{name}</h1>
        <TypedRole text="Senior QA Automation Engineer, Playwright + API + AI-powered QA" />
        <div className="mt-6 space-y-3 text-dark-300 leading-relaxed">
          <p>
            7+ years in IT. I test web applications for US-based and international teams, by hand and with automated suites.
          </p>
          <p>
            My current focus is Playwright + Pytest for cross-browser automation, Postman + Pytest for REST and GraphQL API testing, and AI-augmented QA using Claude and ChatGPT for test case generation and auto-healing locators. I also have strong e-commerce experience across WooCommerce, Shopify, Magento 2, WordPress, including Stripe checkout flows.
          </p>
          <p>Based in Wroclaw, Poland. Remote, B2B.</p>
        </div>
        <div className="mt-8">
          <CtaButtons />
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-2">
        {areas.map(area => (
          <Link key={area.href} href={area.href} className="card group flex flex-col p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-white">{area.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-dark-300">{area.text}</p>
            <p className="mt-4 text-xs text-dark-500">{area.note}</p>
            <span className="mt-6 text-sm font-medium text-primary-400 transition group-hover:text-primary-500">
              Open {area.title}
            </span>
          </Link>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Quick facts</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="border-t border-dark-800 pt-3">
              <dt className="text-xs text-dark-500">{label}</dt>
              <dd className="mt-1 text-sm text-dark-200">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Download CV</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {cvs.map(cv => (
            <a
              key={cv.href}
              href={cv.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center justify-between px-5 py-4"
            >
              <span className="text-sm font-medium text-white">{cv.label}</span>
              <span className="text-xs text-dark-500">Download</span>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-16 scroll-mt-24">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Contact</h2>
        <p className="mt-2 text-sm text-dark-400">Tell me about the role or the project. I usually answer within one working day.</p>
        <ContactForm />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {contacts.map(contact => (
            <li key={contact.label} className="flex items-baseline gap-3 text-sm">
              <span className="w-20 shrink-0 text-dark-500">{contact.label}</span>
              <a
                href={contact.href}
                target={contact.external ? '_blank' : undefined}
                rel={contact.external ? 'noopener noreferrer' : undefined}
                className="link-hover break-all text-dark-200 transition hover:text-white"
              >
                {contact.value}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
