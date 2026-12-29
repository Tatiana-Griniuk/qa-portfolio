import type { Metadata } from 'next'
import Tags from '@/components/Tags'
import SampleBadge from '@/components/SampleBadge'
import CodeSample from '@/components/CodeSample'
import CtaBlock from '@/components/CtaBlock'

export const metadata: Metadata = {
  title: 'Automation',
  description: 'Test automation by Tatiana Griniuk, Playwright, Pytest, Selenium, Cypress, API tests, regression suites in CI. With sample tests for saucedemo.com.',
}

const practices = [
  'Page Object for UI tests, so a changed screen means one fix, not fifty',
  'Pytest fixtures for login, test data and clean browser sessions',
  'Stable locators: data-test attributes and roles before long XPath',
  'Every test is independent and can run alone or in parallel',
  'API calls for setup and fast checks, UI only for real user flows',
  'Headless runs in CI on every push, screenshots and traces on failure',
  'Flaky tests are fixed or quarantined, not retried forever',
]

const stack = [
  'Python',
  'Pytest',
  'unittest',
  'Selenium WebDriver',
  'Playwright',
  'Cypress',
  'Appium',
  'TypeScript',
  'JavaScript',
  'Postman',
  'Swagger',
  'REST APIs',
  'SQL',
  'Jenkins',
  'GitHub Actions',
  'GitLab CI',
  'Docker',
  'BrowserStack',
  'Git',
]

const cartSpec = `
import { test, expect, type Page } from '@playwright/test'

test.use({ baseURL: 'https://www.saucedemo.com' })

async function login(page: Page, user: string) {
  await page.goto('/')
  await page.locator('[data-test="username"]').fill(user)
  await page.locator('[data-test="password"]').fill('secret_sauce')
  await page.locator('[data-test="login-button"]').click()
}

test.describe('login and cart', () => {
  test('TC-01 standard user sees the products page', async ({ page }) => {
    await login(page, 'standard_user')
    await expect(page).toHaveURL(/inventory\\.html/)
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6)
  })

  test('TC-02 locked out user gets an error', async ({ page }) => {
    await login(page, 'locked_out_user')
    await expect(page.locator('[data-test="error"]')).toContainText('locked out')
    await expect(page).not.toHaveURL(/inventory\\.html/)
  })

  test('TC-04 add to cart updates the badge', async ({ page }) => {
    await login(page, 'standard_user')
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible()
  })
})
`

const checkoutPy = `
from playwright.sync_api import Page, expect

BASE_URL = "https://www.saucedemo.com"


class LoginPage:
    def __init__(self, page: Page):
        self.page = page

    def login(self, user: str, password: str = "secret_sauce"):
        self.page.goto(BASE_URL)
        self.page.locator('[data-test="username"]').fill(user)
        self.page.locator('[data-test="password"]').fill(password)
        self.page.locator('[data-test="login-button"]').click()


class CheckoutPage:
    def __init__(self, page: Page):
        self.page = page

    def add_backpack_and_open_checkout(self):
        self.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        self.page.locator('[data-test="shopping-cart-link"]').click()
        self.page.locator('[data-test="checkout"]').click()

    def fill_info(self, first: str, last: str, zip_code: str):
        self.page.locator('[data-test="firstName"]').fill(first)
        self.page.locator('[data-test="lastName"]').fill(last)
        self.page.locator('[data-test="postalCode"]').fill(zip_code)
        self.page.locator('[data-test="continue"]').click()

    def finish(self):
        self.page.locator('[data-test="finish"]').click()


def test_tc08_order_with_one_product(page: Page):
    LoginPage(page).login("standard_user")
    checkout = CheckoutPage(page)
    checkout.add_backpack_and_open_checkout()
    checkout.fill_info("John", "Doe", "50-001")

    expect(page.locator('[data-test="subtotal-label"]')).to_have_text("Item total: $29.99")
    expect(page.locator('[data-test="tax-label"]')).to_have_text("Tax: $2.40")
    expect(page.locator('[data-test="total-label"]')).to_have_text("Total: $32.39")

    checkout.finish()
    expect(page.locator('[data-test="complete-header"]')).to_have_text("Thank you for your order!")
    expect(page.locator('[data-test="shopping-cart-badge"]')).to_have_count(0)
`

const apiPy = `
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"


def test_get_post_has_expected_fields():
    response = requests.get(f"{BASE_URL}/posts/1", timeout=10)
    assert response.status_code == 200
    body = response.json()
    assert body["id"] == 1
    assert set(body) == {"userId", "id", "title", "body"}


def test_filter_posts_by_user():
    response = requests.get(f"{BASE_URL}/posts", params={"userId": 1}, timeout=10)
    assert response.status_code == 200
    posts = response.json()
    assert len(posts) == 10
    assert all(post["userId"] == 1 for post in posts)


def test_create_post_returns_201_and_echoes_data():
    payload = {"title": "qa sample", "body": "created from pytest", "userId": 1}
    response = requests.post(f"{BASE_URL}/posts", json=payload, timeout=10)
    assert response.status_code == 201
    body = response.json()
    assert body["title"] == payload["title"]
    assert "id" in body


def test_missing_post_returns_404():
    response = requests.get(f"{BASE_URL}/posts/99999", timeout=10)
    assert response.status_code == 404
`

const workflow = `
name: tests

on:
  push:
  pull_request:

jobs:
  playwright-ts:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --project=chromium
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report

  pytest:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - run: pip install pytest pytest-playwright requests
      - run: playwright install --with-deps chromium
      - run: pytest -v --browser chromium --tracing retain-on-failure
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-traces
          path: test-results
`

export default function AutomationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="max-w-3xl pt-16">
        <h1 className="text-4xl font-bold tracking-tight text-white">Automation</h1>
        <p className="mt-4 leading-relaxed text-dark-300">
          I started with Python + Selenium WebDriver and unittest, writing every test by hand. Today I build suites with Pytest and Playwright, keep API tests next to UI tests and run everything in CI on every build. Regression suites for web apps, cross-browser runs on BrowserStack, mobile web with Appium.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">How I build a suite</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {practices.map(item => (
            <li key={item} className="panel flex gap-3 p-4 text-sm text-dark-300">
              <span className="text-primary-400">-</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Stack</h2>
        <div className="mt-4">
          <Tags items={stack} />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold text-white">Sample tests</h2>
        <div className="mt-3">
          <SampleBadge>sample, written for the public practice app saucedemo.com</SampleBadge>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-dark-400">
          The UI tests cover the cases from the sample test plan on the Manual QA page (TC-01, TC-02, TC-04, TC-08). The API test uses the public JSONPlaceholder API. None of this is client code.
        </p>

        <div className="mt-8 space-y-8">
          <CodeSample
            title="Playwright + TypeScript: login and cart"
            file="tests/cart.spec.ts"
            lang="TypeScript"
            code={cartSpec}
            run="npx playwright test tests/cart.spec.ts"
          />
          <CodeSample
            title="Pytest + Playwright with page objects: full checkout"
            file="tests/test_checkout.py"
            lang="Python"
            code={checkoutPy}
            run="pytest tests/test_checkout.py --browser chromium"
          />
          <CodeSample
            title="API tests with Pytest + requests"
            file="tests/test_api_posts.py"
            lang="Python"
            code={apiPy}
            run="pytest tests/test_api_posts.py -v"
          />
          <CodeSample
            title="CI: both suites on every push"
            file=".github/workflows/tests.yml"
            lang="YAML"
            code={workflow}
          />
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">AI in my testing</h2>
        <p className="mt-4 leading-relaxed text-dark-300">
          I use ChatGPT and Claude to draft test cases from requirements, write the first version of a test and read long failure logs. Then I review every line: locators, assertions, waits, test data. Nothing goes into the suite until I ran it against the real app and understand why it passes. This cut the setup time of a new suite by around half.
        </p>
      </section>

      <CtaBlock
        title="Need automation for your web app?"
        text="Regression suites, API tests and CI from day one. Remote, B2B, full-time or part-time."
      />
    </div>
  )
}
