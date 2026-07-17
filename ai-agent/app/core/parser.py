import re


class TaskParser:

    def parse(self, instructions: str) -> list:

        steps = []

        lines = [
            line.strip()
            for line in instructions.split("\n")
            if line.strip()
        ]

        for line in lines:

            # Remove numbering
            line = re.sub(
                r"^\d+\.\s*",
                "",
                line
            )

            text = line.lower()

            # ------------------------
            # Open URL
            # ------------------------
            if text.startswith("open"):

                url = self.extract_url(line)

                if url:
                    steps.append({
                        "action": "open_page",
                        "url": url
                    })

            # ------------------------
            # Click
            # ------------------------
            elif text.startswith("click"):

                selector = line[5:].strip()

                steps.append({
                    "action": "click",
                    "selector": selector
                })

            # ------------------------
            # Type Text
            # ------------------------
            elif text.startswith("type"):

                value = line[4:].strip()

                steps.append({
                    "action": "type_text",
                    "selector": 'input[name="search_query"]',
                    "text": value
                })

            # ------------------------
            # Press Key
            # ------------------------
            elif text.startswith("press"):

                key = line[5:].strip()

                steps.append({
                    "action": "press_key",
                    "key": key
                })

            # ------------------------
            # Wait
            # ------------------------
            elif text.startswith("wait"):

                seconds = self.extract_number(line)

                steps.append({
                    "action": "wait",
                    "seconds": seconds
                })

            # ------------------------
            # Scroll
            # ------------------------
            elif text.startswith("scroll"):

                steps.append({
                    "action": "scroll"
                })

            # ------------------------
            # Screenshot
            # ------------------------
            elif "screenshot" in text:

                steps.append({
                    "action": "screenshot"
                })

            # ------------------------
            # Extract Page Title
            # ------------------------
            elif "extract page title" in text:

                steps.append({
                    "action": "extract_title"
                })

            # ------------------------
            # Extract First Heading
            # ------------------------
            elif "extract first heading" in text:

                steps.append({
                    "action": "extract_text",
                    "selector": "h1"
                })

            # ------------------------
            # Extract Text
            # ------------------------
            elif text.startswith("extract"):

                selector = line[7:].strip()

                steps.append({
                    "action": "extract_text",
                    "selector": selector
                })

        print("\n========== PARSER OUTPUT ==========")
        print(steps)
        print("===================================\n")

        return steps

    @staticmethod
    def extract_url(text: str):

        match = re.search(
            r"https?://[^\s]+",
            text
        )

        return (
            match.group(0)
            if match
            else ""
        )

    @staticmethod
    def extract_number(text: str):

        match = re.search(
            r"\d+",
            text
        )

        return (
            int(match.group())
            if match
            else 1
        )


parser = TaskParser()