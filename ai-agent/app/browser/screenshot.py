from pathlib import Path
from datetime import datetime

from app.browser.browser import browser_manager


# Root screenshots directory
SCREENSHOTS_DIR = Path("screenshots")


async def take_screenshot(
    filename: str | None = None,
    full_page: bool = True
):
    """
    Capture a screenshot of the current page.

    Args:
        filename (str): Optional screenshot name
        full_page (bool): Capture full page

    Returns:
        dict
    """

    try:
        page = await browser_manager.get_page()

        # Create screenshots directory
        SCREENSHOTS_DIR.mkdir(
            parents=True,
            exist_ok=True
        )

        # Auto-generate filename
        if not filename:
            timestamp = datetime.now().strftime(
                "%Y%m%d_%H%M%S"
            )

            filename = (
                f"screenshot_{timestamp}.png"
            )

        filepath = SCREENSHOTS_DIR / filename

        await page.screenshot(
            path=str(filepath),
            full_page=full_page
        )

        return {
            "success": True,
            "action": "screenshot",
            "file": str(filepath)
        }

    except Exception as e:
        return {
            "success": False,
            "action": "screenshot",
            "error": str(e)
        }