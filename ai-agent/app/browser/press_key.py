from app.browser.browser import browser_manager


async def press_key(key: str):
    """
    Press a keyboard key.

    Args:
        key (str): Keyboard key
                   Examples:
                   Enter
                   Tab
                   Escape
                   ArrowDown
                   ArrowUp
                   ArrowLeft
                   ArrowRight
    """

    try:
        page = await browser_manager.get_page()

        await page.keyboard.press(
            key
        )

        return {
            "success": True,
            "action": "press_key",
            "key": key
        }

    except Exception as e:

        return {
            "success": False,
            "action": "press_key",
            "key": key,
            "error": str(e)
        }