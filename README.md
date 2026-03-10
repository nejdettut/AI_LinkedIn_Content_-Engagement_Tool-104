# AI LinkedIn Content Generator

AI-powered SaaS platform for generating high-engagement LinkedIn content.

## Features
- **AI Post Generator**: Create viral posts from a single idea.
- **Thread Generator**: Convert topics into multi-post series.
- **Hook Generator**: Craft attention-grabbing openings.
- **Comment Generator**: Suggestions to boost engagement.
- **Hashtag Generator**: Trend-aligned hashtag recommendations.
- **Content Optimizer**: AI-driven quality checks.

## Tech Stack
- **Backend**: FastAPI, CrewAI, LangChain, Redis
- **Frontend**: Next.js, Tailwind CSS
- **AI**: OpenAI GPT-4

## Setup
1. Clone the repository.
2. Install backend dependencies: `pip install -r requirements.txt`
3. Set up environment variables in `.env`.
4. Run backend: `uvicorn app.main:app --reload`
5. Install frontend dependencies: `cd frontend/nextjs-app && npm install`
6. Run frontend: `npm run dev`
