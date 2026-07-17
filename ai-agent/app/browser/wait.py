import asyncio

from app.browser.browser import browser_manager


async def wait(seconds: int = 1):
    """
    Wait for a specified number of seconds.

    Args:
        seconds (int): Number of seconds to wait
    """

    try:
        await asyncio.sleep(seconds)

        return {
            "success": True,
            "action": "wait",
            "seconds": seconds
        }

    except Exception as e:
        return {
            "success": False,
            "action": "wait",
            "error": str(e)
        }


async def wait_for_selector(
    selector: str,
    timeout: int = 10000
):
    """
    Wait until an element appears on the page.

    Args:
        selector (str): CSS selector
        timeout (int): Timeout in milliseconds
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=timeout
        )

        return {
            "success": True,
            "action": "wait_for_selector",
            "selector": selector
        }

    except Exception as e:
        return {
            "success": False,
            "action": "wait_for_selector",
            "selector": selector,
            "error": str(e)
        }


async def wait_for_load():
    """
    Wait until page finishes loading.
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_load_state(
            "networkidle"
        )

        return {
            "success": True,
            "action": "wait_for_load"
        }

    except Exception as e:
        return {
            "success": False,
            "action": "wait_for_load",
            "error": str(e)
        }