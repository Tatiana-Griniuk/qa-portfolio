import { Fragment, type ReactNode } from 'react'
import type { Metadata } from 'next'
import Tags from '@/components/Tags'
import SampleBadge from '@/components/SampleBadge'
import CtaBlock from '@/components/CtaBlock'

export const metadata: Metadata = {
  title: 'Manual QA',
  description: 'Manual QA by Tatiana Griniuk, test strategy, test plans, test cases, bug reports, regression, E2E, UAT. With sample docs for saucedemo.com.',
}

const work = [
  {
    title: 'Planning and docs',
    items: [
      'Test strategy and test plans',
      'Test cases with clear steps and expected results',
      'Traceability matrix, requirement to test case',
      'Release reports',
    ],
  },
  {
    title: 'Test execution',
    items: [
      'Smoke and regression before each release',
      'E2E flows and UAT',
      'Exploratory testing of new features',
      'Cross-browser and cross-OS testing on BrowserStack',
      'Mobile web testing',
    ],
  },
  {
    title: 'API and data',
    items: [
      'API testing with Postman and Swagger',
      'SQL queries to check data after UI actions',
    ],
  },
  {
    title: 'Bugs',
    items: [
      'Bug reports in Jira: steps, environment, actual and expected result, severity',
      'Screenshots, screen recordings and logs attached',
      'Retest and regression after the fix',
    ],
  },
  {
    title: 'Performance, security, accessibility',
    items: [
      'Lighthouse and GTMetrix for page speed',
      'JMeter and k6 for load checks',
      'Snyk and Mozilla Observatory for security checks',
      'Accessibility checks against WCAG',
    ],
  },
]

const tools = [
  'Jira',
  'Confluence',
  'BrowserStack',
  'Postman',
  'Swagger',
  'SQL',
  'Lighthouse',
  'GTMetrix',
  'JMeter',
  'k6',
  'Snyk',
  'Mozilla Observatory',
  'Git',
  'GitHub',
  'GitLab',
  'Bitbucket',
  'Agile/Scrum',
]

const plan = [
  {
    title: 'Scope',
    items: [
      'Login and logout',
      'Products page and sorting by name and price',
      'Cart: add, remove, cart badge count',
      'Checkout: Your Information, Overview, Complete',
    ],
  },
  {
    title: 'Out of scope',
    items: [
      'Real payment and shipping (the app has none)',
      'Backend and API (not public)',
      'Load and performance testing',
      'Footer social links',
    ],
  },
  {
    title: 'Approach',
    items: [
      'Smoke on each build: login, add to cart, checkout',
      'Functional testing from the test cases, High priority first',
      'Negative tests with locked_out_user and invalid input',
      'Exploratory sessions with problem_user',
      'Main flows automated and run in CI as regression',
    ],
  },
  {
    title: 'Environments',
    items: [
      'Chrome, Firefox, Edge on Windows 11',
      'Safari on macOS',
      'Mobile web: Safari on iOS, Chrome on Android (BrowserStack)',
      'Users: standard_user, locked_out_user, problem_user, password secret_sauce',
    ],
  },
  {
    title: 'Entry criteria',
    items: [
      'Build is deployed and the site opens',
      'Test users can log in (except locked_out_user)',
      'Test cases are reviewed',
    ],
  },
  {
    title: 'Exit criteria',
    items: [
      'All High priority cases executed and passed',
      'No open Critical or High bugs',
      'Medium and Low bugs triaged with the product owner',
      'Release report shared with the team',
    ],
  },
  {
    title: 'Risks',
    items: [
      'The app is public and can change without notice',
      'Cart is kept in browser local storage, so each test starts from a clean session',
      'problem_user has known bugs that can hide other issues',
    ],
  },
]

const cases = [
  {
    id: 'TC-01',
    title: 'Login with valid credentials',
    pre: 'Login page is open',
    steps: ['Enter standard_user in Username', 'Enter secret_sauce in Password', 'Click Login'],
    expected: 'Products page opens (/inventory.html) with 6 products',
    priority: 'High',
  },
  {
    id: 'TC-02',
    title: 'Locked out user cannot log in',
    pre: 'Login page is open',
    steps: ['Enter locked_out_user in Username', 'Enter secret_sauce in Password', 'Click Login'],
    expected: 'Error "Epic sadface: Sorry, this user has been locked out." is shown, user stays on the login page',
    priority: 'High',
  },
  {
    id: 'TC-03',
    title: 'Login with wrong password',
    pre: 'Login page is open',
    steps: ['Enter standard_user in Username', 'Enter wrong_pass in Password', 'Click Login'],
    expected: 'Error "Epic sadface: Username and password do not match any user in this service" is shown',
    priority: 'Medium',
  },
  {
    id: 'TC-04',
    title: 'Add product to cart updates the badge',
    pre: 'Logged in as standard_user, cart is empty',
    steps: ['On the Products page click Add to cart for Sauce Labs Backpack'],
    expected: 'Cart badge shows 1, the button changes to Remove',
    priority: 'High',
  },
  {
    id: 'TC-05',
    title: 'Remove product from cart',
    pre: 'Logged in as standard_user, Sauce Labs Backpack is in the cart',
    steps: ['Click the cart icon', 'On Your Cart click Remove for Sauce Labs Backpack'],
    expected: 'Product is removed from the list, cart badge is not shown',
    priority: 'Medium',
  },
  {
    id: 'TC-06',
    title: 'Sort products by price, low to high',
    pre: 'Logged in as standard_user, Products page is open',
    steps: ['Open the sort dropdown', 'Select Price (low to high)'],
    expected: 'Prices go up from first to last. First is Sauce Labs Onesie $7.99, last is Sauce Labs Fleece Jacket $49.99',
    priority: 'Medium',
  },
  {
    id: 'TC-07',
    title: 'Checkout requires First Name',
    pre: 'Logged in, one product in cart, Checkout: Your Information is open',
    steps: ['Leave First Name empty', 'Enter Doe in Last Name and 50-001 in Zip/Postal Code', 'Click Continue'],
    expected: 'Error "Error: First Name is required" is shown, user stays on the same step',
    priority: 'Medium',
  },
  {
    id: 'TC-08',
    title: 'Complete an order with one product',
    pre: 'Logged in as standard_user, Sauce Labs Backpack is in the cart',
    steps: [
      'Open the cart and click Checkout',
      'Enter John, Doe, 50-001 and click Continue',
      'Check the totals on Checkout: Overview',
      'Click Finish',
    ],
    expected: 'Overview shows Item total: $29.99, Tax: $2.40, Total: $32.39. After Finish the page shows "Thank you for your order!" and the cart badge is gone',
    priority: 'High',
  },
]

const bugSteps = [
  'Open https://www.saucedemo.com and log in as problem_user / secret_sauce',
  'Click Add to cart for Sauce Labs Backpack',
  'Click the cart icon, then Checkout',
  'Enter "John" in First Name',
  'Enter "Doe" in Last Name',
  'Enter "50-001" in Zip/Postal Code',
  'Click Continue',
]

const bug: [string, ReactNode][] = [
  ['ID', 'BUG-01'],
  ['Title', 'problem_user: Last Name field on checkout does not keep input, order cannot be placed'],
  ['Environment', 'https://www.saucedemo.com, Chrome on Windows 11, user problem_user'],
  ['Severity / Priority', 'High / High, checkout is blocked for this user'],
  ['Reproducible', 'Always, 5 of 5 tries'],
  ['Preconditions', 'Logged in as problem_user, one product in the cart'],
  [
    'Steps to reproduce',
    <ol key="steps" className="list-decimal space-y-1 pl-4">
      {bugSteps.map(step => (
        <li key={step}>{step}</li>
      ))}
    </ol>,
  ],
  [
    'Actual result',
    'Last Name stays empty. Characters typed in Last Name replace the value in First Name. After Continue the error "Error: Last Name is required" is shown and the user cannot get to Checkout: Overview.',
  ],
  ['Expected result', 'First Name keeps "John", Last Name shows "Doe", Continue opens Checkout: Overview.'],
  ['Notes', 'Same steps with standard_user work as expected.'],
  ['Attachments', 'Screen recording of steps 4 to 7, screenshot of the error message, browser console log. Attached to the Jira ticket.'],
]

const matrix = [
  { id: 'REQ-01', req: 'User can log in with valid credentials', cases: 'TC-01', auto: 'cart.spec.ts' },
  { id: 'REQ-02', req: 'Locked or invalid users cannot log in and see an error', cases: 'TC-02, TC-03', auto: 'cart.spec.ts (TC-02)' },
  { id: 'REQ-03', req: 'User can add and remove products, badge shows the count', cases: 'TC-04, TC-05', auto: 'cart.spec.ts (TC-04)' },
  { id: 'REQ-04', req: 'User can sort products by name and price', cases: 'TC-06', auto: 'Manual only' },
  { id: 'REQ-05', req: 'Checkout asks for first name, last name and postal code', cases: 'TC-07', auto: 'Manual only' },
  { id: 'REQ-06', req: 'User can place an order and sees a confirmation', cases: 'TC-08', auto: 'test_checkout.py' },
]

const th = 'px-4 py-3 text-xs font-medium uppercase tracking-wider text-dark-500'
const td = 'px-4 py-3 align-top'

export default function ManualPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="max-w-3xl pt-16">
        <h1 className="text-4xl font-bold tracking-tight text-white">Manual QA</h1>
        <p className="mt-4 leading-relaxed text-dark-300">
          I plan and run testing for web applications, from the test strategy to the release report. Most of my work is for US-based and international teams, in Jira and Confluence, in Scrum.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">What I do</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {work.map(group => (
            <div key={group.title} className="panel p-5">
              <h3 className="font-medium text-white">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-dark-300">
                {group.items.map(item => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary-400">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 border-l-2 border-primary-500 pl-4">
        <p className="text-dark-200">
          Built a team&apos;s QA documentation from scratch. It sped up team throughput by roughly 150%.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Tools</h2>
        <div className="mt-4">
          <Tags items={tools} />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold text-white">Sample documentation</h2>
        <div className="mt-3">
          <SampleBadge>sample, written for the public practice app saucedemo.com</SampleBadge>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-dark-400">
          Swag Labs at{' '}
          <a href="https://www.saucedemo.com" target="_blank" rel="noopener noreferrer" className="link-hover text-dark-200 hover:text-white">
            saucedemo.com
          </a>{' '}
          is a public demo shop made for testing practice. These docs show how I write test documentation. They are not from a client project.
        </p>

        <h3 className="mt-12 text-lg font-semibold text-white">Test plan: Swag Labs web shop</h3>
        <p className="mt-2 text-sm text-dark-400">
          Goal: confirm a user can log in, find products, manage the cart and place an order.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {plan.map(block => (
            <div key={block.title} className="panel p-5">
              <h4 className="text-sm font-medium text-white">{block.title}</h4>
              <ul className="mt-3 space-y-1.5 text-sm text-dark-300">
                {block.items.map(item => (
                  <li key={item} className="flex gap-2">
                    <span className="text-dark-500">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-semibold text-white">Test cases</h3>
        <p className="mt-2 text-sm text-dark-400 sm:hidden">Scroll the table sideways.</p>
        <div tabIndex={0} className="panel mt-4 overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr>
                <th className={th}>ID</th>
                <th className={th}>Title</th>
                <th className={th}>Preconditions</th>
                <th className={th}>Steps</th>
                <th className={th}>Expected result</th>
                <th className={th}>Priority</th>
              </tr>
            </thead>
            <tbody className="text-dark-300">
              {cases.map(tc => (
                <tr key={tc.id} className="border-t border-dark-800">
                  <td className={`${td} whitespace-nowrap font-mono text-xs text-dark-200`}>{tc.id}</td>
                  <td className={`${td} text-dark-100`}>{tc.title}</td>
                  <td className={td}>{tc.pre}</td>
                  <td className={td}>
                    <ol className="list-decimal space-y-1 pl-4">
                      {tc.steps.map(step => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </td>
                  <td className={td}>{tc.expected}</td>
                  <td className={`${td} whitespace-nowrap ${tc.priority === 'High' ? 'text-amber-300' : 'text-dark-300'}`}>{tc.priority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-12 text-lg font-semibold text-white">Bug report</h3>
        <div className="panel mt-4 p-5 text-sm">
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[180px_1fr]">
            {bug.map(([label, value]) => (
              <Fragment key={label}>
                <dt className="text-dark-500">{label}</dt>
                <dd className="break-words text-dark-200">{value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>

        <h3 className="mt-12 text-lg font-semibold text-white">Traceability matrix</h3>
        <p className="mt-2 text-sm text-dark-400">Requirement to test case IDs. The automated samples are on the Automation page.</p>
        <div tabIndex={0} className="panel mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr>
                <th className={th}>Req ID</th>
                <th className={th}>Requirement</th>
                <th className={th}>Test cases</th>
                <th className={th}>Automated sample</th>
              </tr>
            </thead>
            <tbody className="text-dark-300">
              {matrix.map(row => (
                <tr key={row.id} className="border-t border-dark-800">
                  <td className={`${td} whitespace-nowrap font-mono text-xs text-dark-200`}>{row.id}</td>
                  <td className={`${td} text-dark-100`}>{row.req}</td>
                  <td className={`${td} whitespace-nowrap font-mono text-xs`}>{row.cases}</td>
                  <td className={`${td} font-mono text-xs ${row.auto === 'Manual only' ? 'text-dark-500' : 'text-dark-200'}`}>{row.auto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBlock
        title="Need someone to own testing?"
        text="Test plans, test cases, regression and clear bug reports, from the first build to the release. Remote, B2B, full-time or part-time."
      />
    </div>
  )
}
