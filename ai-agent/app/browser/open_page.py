from app.browser.browser import browser_manager


async def open_page(url: str):
    """
    Open a webpage in the browser.

    Args:
        url (str): Website URL
    """

    page = await browser_manager.get_page()

    await page.goto(
        url,
        wait_until="networkidle"
    )

    return {
        "success": True,
        "action": "open_page",
        "url": url
    }