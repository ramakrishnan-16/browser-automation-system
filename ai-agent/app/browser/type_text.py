from app.browser.browser import browser_manager


async def type_text(selector: str, text: str):
    """
    Type text into an input field.

    Args:
        selector (str): CSS selector of input element
        text (str): Text to enter
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=10000
        )

        await page.fill(
            selector,
            text
        )

        return {
            "success": True,
            "action": "type_text",
            "selector": selector,
            "text": text
        }

    except Exception as e:
        return {
            "success": False,
            "action": "type_text",
            "selector": selector,
            "error": str(e)
        }