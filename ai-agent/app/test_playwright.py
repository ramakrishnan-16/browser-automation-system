import asyncio
from playwright.async_api import async_playwright

async def main():

    p = await async_playwright().start()

    browser = await p.chromium.launch(
        headless=True
    )

    page = await browser.new_page()

    await page.goto(
        "https://www.wikipedia.org"
    )

    print(await page.title())

    await browser.close()
    await p.stop()

asyncio.run(main())