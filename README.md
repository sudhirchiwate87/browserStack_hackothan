# 🚀 BrowserStack Cross-Browser Automation Agent

> **Hackathon Submission** — Login Scenario Automation for [ecommercebs.vercel.app](https://ecommercebs.vercel.app)

[![BrowserStack Status](https://automate.browserstack.com/badge.svg)](https://automate.browserstack.com)
[![CI](https://github.com/YOUR_USERNAME/browserstack-automation/actions/workflows/browserstack.yml/badge.svg)](https://github.com/YOUR_USERNAME/browserstack-automation/actions)

---

## 📋 Overview

This project implements a **Cross-Browser Automation Agent** that:

1. ✅ Automates the **Login Scenario** on `ecommercebs.vercel.app`
2. 🌐 Executes tests across **6 platforms** (Windows, macOS, iOS, Android)
3. 🤖 Uses the **BrowserStack SDK** via WebdriverIO
4. 🔄 Runs automatically via **GitHub Actions CI/CD**

---

## 🧪 Test Cases

| ID | Scenario | Expected Result |
|----|----------|----------------|
| TC-01 | Valid Login | Redirect to home / success element visible |
| TC-02 | Invalid Login | Error message displayed |
| TC-03 | Empty Fields | Validation messages / stay on login page |

---

## 🖥️ Platforms Tested

| Platform | OS | Browser | Type |
|----------|----|---------|------|
| win-chrome | Windows 11 | Chrome (latest) | Desktop |
| win-firefox | Windows 10 | Firefox (latest) | Desktop |
| mac-safari | macOS Ventura | Safari (latest) | Desktop |
| mac-chrome | macOS Sonoma | Chrome (latest) | Desktop |
| ios-safari | iPhone 15 · iOS 17 | Safari | Mobile |
| android-chrome | Samsung Galaxy S23 · Android 13 | Chrome | Mobile |

---

## 🔗 BrowserStack Public Build Link

> 👉 **[View Live Build on BrowserStack Automate](https://automate.browserstack.com/builds/YOUR_BUILD_ID)**
>
> _(Replace with your actual public build URL after first run)_

---

## 🛠️ Setup & Run

### Prerequisites
- Node.js ≥ 18
- BrowserStack account ([free trial](https://www.browserstack.com/users/sign_up))

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/browserstack-automation.git
cd browserstack-automation
npm install
```

### 2. Configure Credentials

```bash
cp .env.example .env
# Edit .env with your BrowserStack username and access key
```

Or export directly:
```bash
export BROWSERSTACK_USERNAME="your_username"
export BROWSERSTACK_ACCESS_KEY="your_access_key"
```

### 3. Run Tests

```bash
# All platforms
npm test

# Specific platform groups
npm run test:windows
npm run test:mac
npm run test:mobile
```

---

## 📁 Project Structure

```
browserstack-automation/
├── config/
│   └── browserstack.config.js   # Platform capabilities & credentials
├── tests/
│   └── login.test.js            # Login scenario test cases
├── utils/
│   └── logger.js                # Pretty console logger
├── reports/
│   └── screenshots/             # Auto-generated screenshots
├── .github/
│   └── workflows/
│       └── browserstack.yml     # GitHub Actions CI/CD
├── .env.example                 # Environment template
├── package.json
└── README.md
```

---

## 🔄 CI/CD via GitHub Actions

The workflow triggers on every push to `main`:

1. Installs Node.js dependencies
2. Runs the full cross-platform test suite on BrowserStack
3. Uploads screenshots as GitHub artifacts
4. Prints the BrowserStack build URL

### Add secrets in GitHub:
`Settings → Secrets → Actions → New repository secret`

| Secret | Value |
|--------|-------|
| `BROWSERSTACK_USERNAME` | Your BS username |
| `BROWSERSTACK_ACCESS_KEY` | Your BS access key |

---

## 📸 Screenshots

Screenshots are captured automatically at key steps:
- Before form submission
- After form submission
- On validation errors

Stored in `reports/screenshots/` and uploaded as GitHub artifacts.

---

## 🏆 Hackathon Requirements Checklist

- [x] AI Agent bootstraps automation test script development
- [x] BrowserStack SDK integration (WebdriverIO)
- [x] Login scenario automated
- [x] Cross-platform: Windows ✅ macOS ✅ iOS ✅ Android ✅
- [x] GitHub repository with all code
- [x] Public BrowserStack build link
- [x] CI/CD via GitHub Actions

---

## 📄 License

MIT
