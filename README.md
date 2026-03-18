# Avihs Builders — End-to-End Test Suite

Automated QA test suite for [avihsbuilder.com](https://avihsbuilder.com) built with [Playwright](https://playwright.dev).
Tests cover all six public routes — UI presence checks and functional interaction tests for each.

---

## Quick Start

> Requires **Node.js v18+**

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browser
npx playwright install chromium

# 3. Run all tests
npx playwright test

# 4. View the HTML report
npx playwright show-report
```

---

## What's Tested

| Route | UI Tests | Functional Tests |
|---|---|---|
| `/` — Home | 38 | 22 |
| `/about` — About | 38 | 16 |
| `/projects` — Projects | 40 | 17 |
| `/privacy-policy` — Privacy Policy | 23 | 15 |
| `/terms` — Terms & Conditions | 25 | 15 |
| `/contact` — Contact | 29 | 24 |
| Performance (load time) | — | 1 |
| **Total** | **193** | **110** |

**302 tests total** — all passing against the live site.

---

## Run Commands

```bash
# All tests
npx playwright test

# By type
npx playwright test --grep @ui
npx playwright test --grep @functional

# By route
npx playwright test tests/step-01-home/
npx playwright test tests/step-02-about/
npx playwright test tests/step-03-projects/
npx playwright test tests/step-04-privacy-policy/
npx playwright test tests/step-05-terms/
npx playwright test tests/step-06-contact/

# Performance only
npx playwright test tests/performance/

# Known bugs only
npx playwright test --grep @BUG

# Watch mode (headed browser)
npx playwright test --headed

# HTML report
npx playwright show-report
```

Or use the npm scripts:

```bash
npm test                  # all tests
npm run test:ui           # UI tests only
npm run test:functional   # functional tests only
npm run report            # open HTML report
```

---

## Folder Structure

```
Avihs Builders Official/
│
├── playwright.config.js        # base URL, browser, retries, reporter
├── package.json                # npm scripts and dependencies
│
├── tests/
│   ├── _template/              # reference templates — excluded from runs
│   │   ├── ui.test.js
│   │   └── functional.test.js
│   │
│   ├── step-01-home/
│   ├── step-02-about/
│   ├── step-03-projects/
│   ├── step-04-privacy-policy/
│   ├── step-05-terms/
│   ├── step-06-contact/
│   └── performance/
│
├── QA-Test-Report.html         # test results document (Confluence-ready)
└── QA-Process-Document.html    # process & toolchain document (Confluence-ready)
```

---

## Test Tags

Every test is tagged for targeted runs:

| Tag | What It Covers |
|---|---|
| `@ui` | Layout and content visibility checks |
| `@functional` | Clicks, navigation, form input, theme toggle, external links |
| `@BUG` | Tests that document confirmed bugs — intentionally failing |

---

## Known Bugs

Bugs found during testing are documented as `[BUG]`-tagged tests inside the relevant test files:

| Route | Bug |
|---|---|
| `/terms` | Domain typo — copy references `avihsbuilders.com` instead of `avihsbuilder.com` |
| `/contact` | Wrong page `<title>` — says "About" instead of "Contact" |
| `/contact` | Email domain mismatch — mailto link uses a different domain than the website |
| `/privacy-policy`, `/terms` | Night mode contrast — content wrapper retains light background, making text hard to read |

---

## Configuration

Key settings in `playwright.config.js`:

| Setting | Value |
|---|---|
| Base URL | `https://avihsbuilder.com` |
| Browser | Desktop Chrome (Chromium) |
| Timeout per test | 30 seconds |
| Retries on failure | 1 |
| Parallel execution | Off |
| Report | HTML (`playwright-report/`) |
| Template folder | Excluded via `testIgnore` |

---

## Adding Tests for a New Route

1. Create a new folder: `tests/step-07-<route-name>/`
2. Copy the templates:
   ```bash
   cp tests/_template/ui.test.js tests/step-07-<route-name>/ui.test.js
   cp tests/_template/functional.test.js tests/step-07-<route-name>/functional.test.js
   ```
3. Replace `ROUTE_HERE` in both files with the actual route (e.g. `/gallery`)
4. Use Claude Code with Playwright MCP to explore the page and fill in assertions
5. Run: `npx playwright test tests/step-07-<route-name>/`

---

## Toolchain

- **[Playwright](https://playwright.dev) v1.58.2** — browser automation and test runner
- **[Claude Code](https://claude.ai/claude-code)** — AI assistant used to explore, write, debug, and document all tests
- **[Playwright MCP](https://github.com/microsoft/playwright-mcp)** — MCP server that gave Claude Code live browser control during exploration

---

## Documentation

Full process documentation is available in the project folder:

- `QA-Test-Report.html` — complete test results with pass/fail breakdown and bug details
- `QA-Process-Document.html` — why testing was introduced, tool choices, workflow, setup guide, and glossary
