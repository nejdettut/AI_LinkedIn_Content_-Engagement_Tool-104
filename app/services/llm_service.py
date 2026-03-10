import os
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

# Force global environment for CrewAI defaults
os.environ["OPENAI_API_KEY"] = os.getenv("GROQ_API_KEY")
os.environ["OPENAI_API_BASE"] = "https://api.groq.com/openai/v1"
os.environ["OPENAI_MODEL_NAME"] = "llama-3.1-8b-instant"

def get_llm():
    return ChatGroq(
        model="llama3-70b-8192",
        temperature=0.7,
        groq_api_key=os.getenv("GROQ_API_KEY")
    )
