from app.browser.browser import browser_manager
from app.core.actions import execute_action
from app.core.logger import (
    log_info,
    log_error,
    log_step
)

import traceback


class TaskExecutor:
    """
    Executes automation steps sequentially.
    """

    async def execute(
        self,
        steps: list,
        headless: bool = False
    ):
        results = []

        try:

            print("\n===================================")
            print("EXECUTOR STARTED")
            print("HEADLESS:", headless)
            print("TOTAL STEPS:", len(steps))
            print("===================================\n")

            log_info(
                "Starting Browser Automation Task"
            )

            # Start Browser
            await browser_manager.start(
                headless=headless
            )

            print("BROWSER STARTED SUCCESSFULLY")

            # Execute Steps
            for index, step in enumerate(
                steps,
                start=1
            ):

                try:

                    print(
                        f"\nSTEP {index}:",
                        step
                    )

                    log_info(
                        f"Step {index} Started"
                    )

                    log_step(step)

                    result = await execute_action(
                        step
                    )

                    print(
                        f"STEP {index} RESULT:"
                    )
                    print(result)

                    results.append(result)

                    if result.get("success"):

                        log_info(
                            f"Step {index} Completed"
                        )

                    else:

                        log_error(
                            f"Step {index} Failed: {result}"
                        )

                except Exception as e:

                    traceback.print_exc()

                    error_result = {
                        "success": False,
                        "step": index,
                        "error": repr(e)
                    }

                    print(
                        f"STEP {index} EXCEPTION:"
                    )
                    print(repr(e))

                    results.append(
                        error_result
                    )

                    log_error(
                        f"Step {index} Exception: {repr(e)}"
                    )

            log_info(
                "Task Execution Completed"
            )

            final_result = {
                "success": True,
                "total_steps": len(steps),
                "results": results
            }

            print("\nFINAL RESULT:")
            print(final_result)

            return final_result

        except Exception as e:

            traceback.print_exc()

            print(
                "\nEXECUTION FAILED:"
            )
            print(repr(e))

            log_error(
                f"Execution Failed: {repr(e)}"
            )

            return {
                "success": False,
                "error": repr(e)
            }

        finally:

            try:

                await browser_manager.close()

                print(
                    "BROWSER CLOSED"
                )

                log_info(
                    "Browser Closed"
                )

            except Exception as e:

                traceback.print_exc()

                print(
                    "BROWSER CLOSE ERROR:"
                )
                print(repr(e))

                log_error(
                    f"Browser Close Error: {repr(e)}"
                )


# Global Executor Instance
executor = TaskExecutor()