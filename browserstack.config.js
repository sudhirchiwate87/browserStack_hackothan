// BrowserStack Automation Config
// Cross-Browser & Cross-Platform Configuration

const BASE_URL = "https://ecommercebs.vercel.app";

const BS_CONFIG = {
  userName: process.env.BROWSERSTACK_USERNAME || "YOUR_BS_USERNAME",
  accessKey: process.env.BROWSERSTACK_ACCESS_KEY || "YOUR_BS_ACCESS_KEY",
  baseUrl: BASE_URL,

  // Cross-platform capabilities
  platforms: [
    // ── Desktop: Windows ──────────────────────────────────────────
    {
      id: "win-chrome",
      label: "Windows 11 · Chrome",
      "bstack:options": {
        os: "Windows",
        osVersion: "11",
        browserName: "Chrome",
        browserVersion: "latest",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "Windows 11 - Chrome",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
    {
      id: "win-firefox",
      label: "Windows 10 · Firefox",
      "bstack:options": {
        os: "Windows",
        osVersion: "10",
        browserName: "Firefox",
        browserVersion: "latest",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "Windows 10 - Firefox",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
    // ── Desktop: macOS ────────────────────────────────────────────
    {
      id: "mac-safari",
      label: "macOS Ventura · Safari",
      "bstack:options": {
        os: "OS X",
        osVersion: "Ventura",
        browserName: "Safari",
        browserVersion: "latest",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "macOS Ventura - Safari",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
    {
      id: "mac-chrome",
      label: "macOS Sonoma · Chrome",
      "bstack:options": {
        os: "OS X",
        osVersion: "Sonoma",
        browserName: "Chrome",
        browserVersion: "latest",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "macOS Sonoma - Chrome",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
    // ── Mobile: iOS ───────────────────────────────────────────────
    {
      id: "ios-safari",
      label: "iPhone 15 · iOS 17",
      "bstack:options": {
        deviceName: "iPhone 15",
        osVersion: "17",
        browserName: "Safari",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "iPhone 15 - iOS 17",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
    // ── Mobile: Android ───────────────────────────────────────────
    {
      id: "android-chrome",
      label: "Samsung Galaxy S23 · Android 13",
      "bstack:options": {
        deviceName: "Samsung Galaxy S23",
        osVersion: "13.0",
        browserName: "Chrome",
        projectName: "EcommerceBS Hackathon",
        buildName: "Cross-Browser Login Suite",
        sessionName: "Galaxy S23 - Android 13",
        debug: true,
        consoleLogs: "info",
        networkLogs: true,
      },
    },
  ],

  // Test credentials for ecommercebs.vercel.app
  credentials: {
    valid: {
      email: "test@ecommercebs.com",
      password: "Test@1234",
    },
    invalid: {
      email: "wrong@user.com",
      password: "wrongpassword",
    },
  },
};

module.exports = BS_CONFIG;
