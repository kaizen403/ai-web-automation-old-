import puppeteer from "puppeteer";

export const login = async ({ website, username, password }) => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(website);
    await page.type("#username", username);
    await page.type("#password", password);
    await page.click("#login-button");
    await page.waitForNavigation();
    console.log("Login successful");
    return "success";
  } catch (err) {
    console.error("Login failed:", err);
    return "error";
  } finally {
    await browser.close();
  }
};
