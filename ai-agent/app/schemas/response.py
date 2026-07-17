from typing import Any, List, Optional

from pydantic import BaseModel


class StepResult(BaseModel):
    """
    Result of a single automation step.
    """

    success: bool

    action: Optional[str] = None

    message: Optional[str] = None

    data: Optional[Any] = None

    error: Optional[str] = None


class ExecutionResponse(BaseModel):
    """
    Task execution response.
    """

    success: bool

    task_name: str

    total_steps: int

    results: List[StepResult]

    error: Optional[str] = None


class ApiResponse(BaseModel):
    """
    Generic API response.
    """

    success: bool

    message: str

    data: Optional[Any] = None


class ErrorResponse(BaseModel):
    """
    Error response.
    """

    success: bool = False

    error: str