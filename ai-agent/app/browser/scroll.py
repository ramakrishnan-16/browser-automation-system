from app.browser.browser import browser_manager


async def scroll_down(
    pixels: int = 1000
):
    """
    Scroll down the page.

    Args:
        pixels (int): Number of pixels to scroll
    """

    try:
        page = await browser_manager.get_page()

        await page.evaluate(
            f"window.scrollBy(0, {pixels})"
        )

        return {
            "success": True,
            "action": "scroll_down",
            "pixels": pixels
        }

    except Exception as e:
        return {
            "success": False,
            "action": "scroll_down",
            "error": str(e)
        }


async def scroll_up(
    pixels: int = 1000
):
    """
    Scroll up the page.

    Args:
        pixels (int): Number of pixels to scroll
    """

    try:
        page = await browser_manager.get_page()

        await page.evaluate(
            f"window.scrollBy(0, -{pixels})"
        )

        return {
            "success": True,
            "action": "scroll_up",
            "pixels": pixels
        }

    except Exception as e:
        return {
            "success": False,
            "action": "scroll_up",
            "error": str(e)
        }


async def scroll_to_top():
    """
    Scroll to top of page.
    """

    try:
        page = await browser_manager.get_page()

        await page.evaluate(
            "window.scrollTo(0, 0)"
        )

        return {
            "success": True,
            "action": "scroll_to_top"
        }

    except Exception as e:
        return {
            "success": False,
            "action": "scroll_to_top",
            "error": str(e)
        }


async def scroll_to_bottom():
    """
    Scroll to bottom of page.
    """

    try:
        page = await browser_manager.get_page()

        await page.evaluate(
            "window.scrollTo(0, document.body.scrollHeight)"
        )

        return {
            "success": True,
            "action": "scroll_to_bottom"
        }

    except Exception as e:
        return {
            "success": False,
            "action": "scroll_to_bottom",
            "error": str(e)
        }


async def scroll_to_element(
    selector: str
):
    """
    Scroll to a specific element.

    Args:
        selector (str): CSS selector
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=10000
        )

        element = await page.query_selector(
            selector
        )

        await element.scroll_into_view_if_needed()

        return {
            "success": True,
            "action": "scroll_to_element",
            "selector": selector
        }

    except Exception as e:
        return {
            "success": False,
            "action": "scroll_to_element",
            "selector": selector,
            "error": str(e)
        }