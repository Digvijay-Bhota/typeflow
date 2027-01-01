import { test, expect, type Page } from "@playwright/test";

test.describe("Typing Input", () => {
  test("leaves physical Ctrl+Alt shortcuts alone (AltGr simulation documented)", async ({
    page,
  }) => {
    // Go to the main typing page where the engine mounts
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    // Ensure the app loads
    const typingArea = page.getByRole("textbox");
    await expect(typingArea).toBeVisible();

    // Focus the typing area
    await typingArea.focus();

    // The first character in the passage has a stable DOM index.
    // We select it specifically by structural position to avoid dynamic resolution bugs.
    const firstChar = page
      .locator('[data-testid="typing-viewport"] span.relative.inline')
      .nth(0);

    // Initially, it should be the active character
    await expect(firstChar).toHaveClass(/bg-surface-elevated\/50/);

    // Get the initial active character's text (e.g. 't' or 'T')
    const initialText = await firstChar.textContent();
    expect(initialText).toBeTruthy();

    // 1. Assert physical Ctrl+Alt+C shortcut is NOT inserted as typed character
    await page.keyboard.press("Control+Alt+c");

    // The first character should STILL be active, and its text unchanged, because the keystroke was ignored
    const newText = await firstChar.textContent();
    expect(newText).toBe(initialText);
    await expect(firstChar).toHaveClass(/bg-surface-elevated\/50/);

    // 2. Genuine AltGraph simulation assertion
    // Since Playwright headless (en-US) doesn't natively map AltGraph to a printable key,
    // we simulate the genuine browser event by dispatching a KeyboardEvent with getModifierState mocked.
    // This proves that the AltGraph-modified printable event reaches the typing input path
    // rather than being classified as a shortcut.
    await typingArea.evaluate((node) => {
      const event = new KeyboardEvent("keydown", {
        key: "@",
        ctrlKey: true,
        altKey: true,
        bubbles: true,
      });
      Object.defineProperty(event, "getModifierState", {
        value: (modifier: string) => modifier === "AltGraph",
      });
      node.dispatchEvent(event);
    });

    // The first character should NO LONGER be active, meaning the engine processed the keystroke
    // rather than dropping it as a shortcut.
    await expect(firstChar).not.toHaveClass(/bg-surface-elevated\/50/);
  });
});

test.describe("Typing languages", () => {
  const characters = '[data-testid="typing-viewport"] span.relative.inline';

  /** Types the first `count` characters shown, pressing Enter at line ends. */
  async function typeShown(page: Page, count: number) {
    const shown = await page.locator(characters).allTextContents();
    await page.getByRole("textbox").focus();
    for (const char of shown.slice(0, count)) {
      if (char.startsWith("↵")) await page.keyboard.press("Enter");
      else await page.keyboard.type(char);
    }
  }

  test("takes Devanagari input in a Hindi test", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "हिन्दी" }).click();
    await expect(page.locator('[role="textbox"][lang="hi"]')).toBeVisible();

    await typeShown(page, 20);

    await expect(page.locator(characters).nth(19)).toHaveClass(/text-emerald-500/);
    await expect(page.locator(`${characters}.text-danger`)).toHaveCount(0);
  });

  test("does not ask for indentation to be typed in a code test", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await page.getByLabel("Code language").selectOption("go");
    // Every Go snippet has several lines, some of them indented.
    await expect(
      page.locator(characters).filter({ hasText: "↵" }).first()
    ).toBeAttached();

    await typeShown(page, 60);

    await expect(page.locator(`${characters}.text-danger`)).toHaveCount(0);
  });
});
