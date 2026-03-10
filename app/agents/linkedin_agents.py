from crewai import Agent

def get_content_strategist():
    # Model on Groq for high speed and high quality
    model = "groq/llama-3.1-8b-instant"
    return Agent(
        role='Content Strategist',
        goal='Analyze ideas, identify target audiences, and research trending hashtags.',
        backstory='You are a master of LinkedIn algorithms and reader psychology.',
        verbose=True,
        allow_delegation=False,
        llm=model
    )

def get_viral_ghostwriter():
    model = "groq/llama-3.1-8b-instant"
    return Agent(
        role='Viral Ghostwriter',
        goal='Generate high-impact LinkedIn posts and viral thread series.',
        backstory='You are a top 1% LinkedIn creator. Your writing is punchy and drives massive engagement.',
        verbose=True,
        allow_delegation=False,
        llm=model
    )

def get_engagement_specialist():
    model = "groq/llama-3.1-8b-instant"
    return Agent(
        role='Engagement & Quality Specialist',
        goal='Suggest engagement-boosting comments and finalize content optimization.',
        backstory='You focus on the social aspect of LinkedIn and polishing content to perfection.',
        verbose=True,
        allow_delegation=False,
        llm=model
    )
