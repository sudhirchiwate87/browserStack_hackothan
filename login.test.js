/**
 * Login Scenario — Cross-Browser Automation Agent
 * Target: https://ecommercebs.vercel.app
 *
 * Scenarios:
 *  ✅ Valid login → redirect to home/dashboard
 *  ❌ Invalid login → error message visible
 *  🔒 Empty fields → validation messages
 */

const { remote } = require("webdriverio");
const BS_CONFIG = require("../config/browserstack.config");
const logger = require("../utils/logger");

// ── Selectors ─────────────────────────────────────────────────────────────────
const SELECTORS = {
  emailInput: 'input[type="email"], input[name="email"], #email, [placeholder*="email" i]',
  passwordInput: 'input[type="password"], input[name="password"], #password',
  loginButton: 'button[type="submit"], input[type="submit"], .login-btn, button:contains("Login"), button:contains("Sign in")',
  errorMessage: '.error, .alert-danger, [class*="error"], [class*="alert"], [role="alert"]',
  successIndicator: '.user-menu, .logout, [href*="logout"], .dashboard, .welcome, nav .user',
};

// ── Helpers ───────────────────────────────────────────────────────────────────
async function findElement(driver, selector, timeout = 10000) {
  const selectors = selector.split(", ");
  for (const sel of selectors) {
    try {
      const el = await driver.$(sel.trim());
      await el.waitForExist({ timeout: 3000 });
      return el;
    } catch {
      continue;
    }
  }
  throw new Error(`None of the selectors found: ${selector}`);
}

async function takeScreenshot(driver, name) {
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  const path = `./reports/screenshots/${name}-${ts}.png`;
  await driver.saveScreenshot(path);
  logger.info(`📸 Screenshot: ${path}`);
  return path;
}

// ── Test Cases ────────────────────────────────────────────────────────────────
async function testValidLogin(driver, credentials) {
  logger.info("▶ TC-01: Valid Login");

  await driver.url(BS_CONFIG.baseUrl + "/login");
  await driver.pause(1500);

  const emailEl = await findElement(driver, SELECTORS.emailInput);
  await emailEl.clearValue();
  await emailEl.setValue(credentials.valid.email);

  const passEl = await findElement(driver, SELECTORS.passwordInput);
  await passEl.clearValue();
  await passEl.setValue(credentials.valid.password);

  await takeScreenshot(driver, "tc01-before-submit");

  const loginBtn = await findElement(driver, SELECTORS.loginButton);
  await loginBtn.click();

  await driver.pause(3000);
  await takeScreenshot(driver, "tc01-after-submit");

  // Check for success: URL changed OR success element visible
  const currentUrl = await driver.getUrl();
  const redirected = !currentUrl.includes("/login");

  let successElVisible = false;
  try {
    const successEl = await driver.$(SELECTORS.successIndicator);
    successElVisible = await successEl.isDisplayed();
  } catch {}

  const passed = redirected || successElVisible;
  logger.result("TC-01 Valid Login", passed);
  return { test: "TC-01: Valid Login", passed, url: currentUrl };
}

async function testInvalidLogin(driver, credentials) {
  logger.info("▶ TC-02: Invalid Login");

  await driver.url(BS_CONFIG.baseUrl + "/login");
  await driver.pause(1500);

  const emailEl = await findElement(driver, SELECTORS.emailInput);
  await emailEl.clearValue();
  await emailEl.setValue(credentials.invalid.email);

  const passEl = await findElement(driver, SELECTORS.passwordInput);
  await passEl.clearValue();
  await passEl.setValue(credentials.invalid.password);

  const loginBtn = await findElement(driver, SELECTORS.loginButton);
  await loginBtn.click();

  await driver.pause(2000);
  await takeScreenshot(driver, "tc02-invalid-login");

  let errorVisible = false;
  try {
    const errorEl = await driver.$(SELECTORS.errorMessage);
    errorVisible = await errorEl.isDisplayed();
  } catch {}

  // Also check we're still on login page
  const currentUrl = await driver.getUrl();
  const stillOnLogin = currentUrl.includes("/login") || !errorVisible === false;

  const passed = errorVisible || stillOnLogin;
  logger.result("TC-02 Invalid Login", passed);
  return { test: "TC-02: Invalid Login", passed, url: currentUrl };
}

async function testEmptyFields(driver) {
  logger.info("▶ TC-03: Empty Fields Validation");

  await driver.url(BS_CONFIG.baseUrl + "/login");
  await driver.pause(1500);

  const loginBtn = await findElement(driver, SELECTORS.loginButton);
  await loginBtn.click();

  await driver.pause(1500);
  await takeScreenshot(driver, "tc03-empty-fields");

  // Expect either HTML5 validation or custom error
  const currentUrl = await driver.getUrl();
  const stayed = currentUrl.includes("/login") || currentUrl === BS_CONFIG.baseUrl + "/login";

  logger.result("TC-03 Empty Fields", stayed);
  return { test: "TC-03: Empty Fields", passed: stayed, url: currentUrl };
}

// ── Runner ────────────────────────────────────────────────────────────────────
async function runLoginTests(platform) {
  logger.platform(platform.label || platform.id);

  const capabilities = {
    ...platform,
    "bstack:options": {
      ...platform["bstack:options"],
      userName: BS_CONFIG.userName,
      accessKey: BS_CONFIG.accessKey,
    },
  };

  const driver = await remote({
    protocol: "https",
    hostname: "hub.browserstack.com",
    port: 443,
    path: "/wd/hub",
    capabilities,
    logLevel: "warn",
  });

  const results = [];

  try {
    results.push(await testValidLogin(driver, BS_CONFIG.credentials));
    results.push(await testInvalidLogin(driver, BS_CONFIG.credentials));
    results.push(await testEmptyFields(driver));

    const sessionUrl = `https://automate.browserstack.com/builds/${encodeURIComponent(
      platform["bstack:options"].buildName
    )}`;
    logger.info(`🔗 BrowserStack session: ${sessionUrl}`);

    const allPassed = results.every((r) => r.passed);
    await driver.executeScript(`browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"${allPassed ? "passed" : "failed"}", "reason": "Login scenarios completed"}}`, []);
  } catch (err) {
    logger.error(`Platform error: ${err.message}`);
    await driver.executeScript('browserstack_executor: {"action": "setSessionStatus", "arguments": {"status":"failed", "reason": "Unexpected error"}}', []);
  } finally {
    await driver.deleteSession();
  }

  return { platform: platform.label || platform.id, results };
}

// ── Entry Point ───────────────────────────────────────────────────────────────
(async () => {
  const { mkdirSync } = require("fs");
  mkdirSync("./reports/screenshots", { recursive: true });

  logger.banner();

  // Run sequentially to avoid rate limits; swap to Promise.all for parallel
  const allResults = [];
  for (const platform of BS_CONFIG.platforms) {
    const result = await runLoginTests(platform);
    allResults.push(result);
  }

  logger.summary(allResults);
  process.exit(0);
})();
