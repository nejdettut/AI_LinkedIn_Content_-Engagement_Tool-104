from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI LinkedIn Content Generator API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes.router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "AI LinkedIn Content Generator API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
