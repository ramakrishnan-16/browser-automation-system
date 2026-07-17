from playwright.async_api import async_playwright

class BrowserManager:
    def __init__(self):
        self.playwright = None
        self.browser = None
        self.context = None
        self.page = None

    async def start(self, headless: bool = False):
        """
        Start Playwright browser.
        """

        self.playwright = await async_playwright().start()

        self.browser = await self.playwright.chromium.launch(
            headless=headless
        )

        self.context = await self.browser.new_context()

        self.page = await self.context.new_page()

        return self.page

    async def get_page(self):
        """
        Return current page instance.
        """

        if self.page is None:
            raise Exception(
                "Browser not started. Call start() first."
            )

        return self.page

    async def close(self):
        """
        Close browser and cleanup.
        """

        if self.context:
            await self.context.close()

        if self.browser:
            await self.browser.close()

        if self.playwright:
            await self.playwright.stop()

        self.playwright = None
        self.browser = None
        self.context = None
        self.page = None

# Global Browser Manager Instance
browser_manager = BrowserManager()