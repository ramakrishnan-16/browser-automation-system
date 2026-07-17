from pathlib import Path

import pandas as pd

from app.browser.browser import browser_manager


CSV_DIR = Path("exports/csv")
EXCEL_DIR = Path("exports/excel")


async def extract_text(selector: str):
    """
    Extract text from first matching element.
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=10000
        )

        text = await page.text_content(
            selector
        )

        return {
            "success": True,
            "action": "extract_text",
            "selector": selector,
            "data": text
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


async def extract_all_text(selector: str):
    """
    Extract text from all matching elements.
    """

    try:
        page = await browser_manager.get_page()

        await page.wait_for_selector(
            selector,
            timeout=10000
        )

        elements = await page.query_selector_all(
            selector
        )

        results = []

        for element in elements:
            text = await element.text_content()

            if text:
                results.append(
                    text.strip()
                )

        return {
            "success": True,
            "action": "extract_all_text",
            "count": len(results),
            "data": results
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


async def extract_links(selector: str = "a"):
    """
    Extract all links.
    """

    try:
        page = await browser_manager.get_page()

        elements = await page.query_selector_all(
            selector
        )

        links = []

        for element in elements:
            href = await element.get_attribute(
                "href"
            )

            if href:
                links.append(href)

        return {
            "success": True,
            "action": "extract_links",
            "count": len(links),
            "data": links
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


def save_to_csv(
    data: list,
    filename: str = "export.csv"
):
    """
    Save extracted data to CSV.
    """

    CSV_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    filepath = CSV_DIR / filename

    df = pd.DataFrame(data)

    df.to_csv(
        filepath,
        index=False
    )

    return str(filepath)


def save_to_excel(
    data: list,
    filename: str = "export.xlsx"
):
    """
    Save extracted data to Excel.
    """

    EXCEL_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    filepath = EXCEL_DIR / filename

    df = pd.DataFrame(data)

    df.to_excel(
        filepath,
        index=False
    )

    return str(filepath)