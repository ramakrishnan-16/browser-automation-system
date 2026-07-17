from typing import List, Dict, Any, Optional

from pydantic import BaseModel, Field


class TaskRequest(BaseModel):
    """
    User automation task request.
    """

    task_name: str = Field(
        ...,
        min_length=3,
        max_length=100
    )

    instructions: str = Field(
        ...,
        min_length=1
    )

    headless: bool = False


class ParsedStep(BaseModel):
    """
    Parsed automation step.
    """

    action: str

    url: Optional[str] = None

    selector: Optional[str] = None

    text: Optional[str] = None

    seconds: Optional[int] = None

    filename: Optional[str] = None


class ExecutionRequest(BaseModel):
    """
    Request sent to executor.
    """

    task_name: str

    steps: List[Dict[str, Any]]

    headless: bool = False