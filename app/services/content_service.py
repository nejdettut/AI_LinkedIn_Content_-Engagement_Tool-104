from app.workflows.agent_pipeline import run_pipeline

class ContentService:
    @staticmethod
    async def generate_all(idea: str):
        return await run_pipeline(idea)
