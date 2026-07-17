import logging
from pathlib import Path
from datetime import datetime


# Create logs directory
LOG_DIR = Path("logs")
LOG_DIR.mkdir(
    parents=True,
    exist_ok=True
)

# Log file name
log_file = LOG_DIR / (
    f"agent_{datetime.now().strftime('%Y%m%d')}.log"
)

# Configure logger
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler(log_file),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger("BrowserAutomationAgent")


def log_info(message: str):
    """
    Log info message.
    """
    logger.info(message)


def log_warning(message: str):
    """
    Log warning message.
    """
    logger.warning(message)


def log_error(message: str):
    """
    Log error message.
    """
    logger.error(message)


def log_step(step: dict):
    """
    Log automation step.
    """

    action = step.get(
        "action",
        "unknown"
    )

    logger.info(
        f"Executing Action: {action} | Data: {step}"
    )