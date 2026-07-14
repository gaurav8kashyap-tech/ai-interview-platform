from fastapi import FastAPI

from routes.interview import router as interview_router
app = FastAPI(
    version="1.0.0",
    title="My FastAPI Application",
    description="This is a sample FastAPI application with versioning and metadata.",
)

app.include_router(interview_router)