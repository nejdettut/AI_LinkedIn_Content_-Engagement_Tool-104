from pydantic import BaseModel

class GenerationRequest(BaseModel):
    idea: str
