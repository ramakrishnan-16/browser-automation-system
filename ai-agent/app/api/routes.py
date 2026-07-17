from fastapi import APIRouter, HTTPException

from app.schemas.task import (
    TaskRequest,
    ExecutionRequest
)

from app.core.parser import parser
from app.core.executor import executor

from app.schemas.response import (
    ApiResponse
)

router = APIRouter()


@router.get("/health")
async def health_check():

    return ApiResponse(
        success=True,
        message="AI Agent is running"
    )


@router.post("/parse")
async def parse_task(task: TaskRequest):

    try:

        steps = parser.parse(
            task.instructions
        )

        print("\n========================")
        print("PARSED STEPS")
        print("========================")
        print(steps)
        print("========================\n")

        return {
            "success": True,
            "task_name": task.task_name,
            "steps": steps
        }

    except Exception as e:

        print("PARSE ERROR:")
        print(repr(e))

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@router.post("/execute")
async def execute_task(task: TaskRequest):

    try:

        steps = parser.parse(
            task.instructions
        )

        print("\n========================")
        print("EXECUTE REQUEST")
        print("========================")
        print("TASK:", task.task_name)
        print("HEADLESS:", task.headless)
        print("STEPS:")
        print(steps)
        print("========================\n")

        result = await executor.execute(
            steps=steps,
            headless=task.headless
        )

        print("\n========================")
        print("EXECUTION RESULT")
        print("========================")
        print(result)
        print("========================\n")

        return result

    except Exception as e:

        print("\nEXECUTE ERROR:")
        print(repr(e))

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@router.post("/execute-steps")
async def execute_steps(
    request: ExecutionRequest
):

    try:

        print("\n========================")
        print("EXECUTE PREPARSED STEPS")
        print("========================")
        print(request.steps)
        print("========================\n")

        result = await executor.execute(
            steps=request.steps,
            headless=request.headless
        )

        print("\n========================")
        print("EXECUTION RESULT")
        print("========================")
        print(result)
        print("========================\n")

        return result

    except Exception as e:

        print("\nEXECUTE STEPS ERROR:")
        print(repr(e))

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )