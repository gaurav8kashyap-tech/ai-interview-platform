from fastapi import FastAPI

from routers.interview import router as interview_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    version="1.0.0",
    title="My FastAPI Application",
    description="This is a sample FastAPI application with versioning and metadata.",
)

origins = [
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(interview_router)