import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        # use locale instead of rtl keyword
        context = await browser.new_context(viewport={'width': 1280, 'height': 1000}, locale='ar-SA')
        page = await context.new_page()
        await page.goto('http://localhost:8000')

        # Force show reveal elements
        await page.evaluate("document.querySelectorAll('.reveal').forEach(el => el.classList.add('show'))")

        await page.screenshot(path='initial_state.png', full_page=True)

        # Focus on contact form
        contact_section = page.locator('#contact')
        await contact_section.scroll_into_view_if_needed()
        await page.screenshot(path='initial_contact.png')

        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
