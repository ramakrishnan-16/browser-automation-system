from app.browser.open_page import open_page
from app.browser.click import click
from app.browser.type_text import type_text
from app.browser.press_key import press_key
from app.browser.wait import (
    wait,
    wait_for_selector,
    wait_for_load
)
from app.browser.screenshot import take_screenshot
from app.browser.scroll import (
    scroll_down,
    scroll_up,
    scroll_to_top,
    scroll_to_bottom,
    scroll_to_element
)
from app.browser.extract import (
    extract_text,
    extract_all_text,
    extract_links
)
from app.browser.browser import browser_manager


async def execute_action(step: dict):
    """
    Execute a single automation step.

    Args:
        step (dict)

    Returns:
        dict
    """

    action = step.get("action")

    # Open Page
    if action == "open_page":
        return await open_page(
            step["url"]
        )

    # Click
    elif action == "click":
        return await click(
            step["selector"]
        )

    # Type Text
    elif action == "type_text":
        return await type_text(
            step["selector"],
            step["text"]
        )

    # Press Keyboard Key
    elif action == "press_key":
        return await press_key(
            step["key"]
        )

    # Wait
    elif action == "wait":
        return await wait(
            step.get("seconds", 1)
        )

    # Wait For Selector
    elif action == "wait_for_selector":
        return await wait_for_selector(
            step["selector"]
        )

    # Wait For Load
    elif action == "wait_for_load":
        return await wait_for_load()

    # Screenshot
    elif action == "screenshot":
        return await take_screenshot(
            filename=step.get("filename")
        )

    # Scroll Down
    elif action == "scroll_down":
        return await scroll_down(
            step.get("pixels", 1000)
        )

    # Scroll Up
    elif action == "scroll_up":
        return await scroll_up(
            step.get("pixels", 1000)
        )

    # Scroll To Top
    elif action == "scroll_to_top":
        return await scroll_to_top()

    # Scroll To Bottom
    elif action == "scroll_to_bottom":
        return await scroll_to_bottom()

    # Scroll To Element
    elif action == "scroll_to_element":
        return await scroll_to_element(
            step["selector"]
        )

    # Extract Text
    elif action == "extract_text":
        return await extract_text(
            step["selector"]
        )

    # Extract Multiple Text
    elif action == "extract_all_text":
        return await extract_all_text(
            step["selector"]
        )

    # Extract Links
    elif action == "extract_links":
        return await extract_links(
            step.get("selector", "a")
        )

    # Extract Page Title
    elif action == "extract_title":
        page = await browser_manager.get_page()

        title = await page.title()

        return {
            "success": True,
            "action": "extract_title",
            "data": title
        }

    else:
        return {
            "success": False,
            "error": f"Unsupported action: {action}"
        }