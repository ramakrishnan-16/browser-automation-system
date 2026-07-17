from app.browser.browser import browser_manager


async def click(selector: str):
    """
    Click an element on the page.

    Args:
        selector (str): CSS selector
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=10000
        )

        await page.click(selector)

        return {
            "success": True,
            "action": "click",
            "selector": selector
        }

    except Exception as e:
        return {
            "success": False,
            "action": "click",
            "selector": selector,
            "error": str(e)
        }