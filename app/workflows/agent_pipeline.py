from crewai import Crew, Process, Task
import asyncio
from app.agents.linkedin_agents import (
    get_content_strategist, get_viral_ghostwriter, get_engagement_specialist
)

async def run_pipeline(user_idea: str):
    # Initialize Agents
    strategist = get_content_strategist()
    ghostwriter = get_viral_ghostwriter()
    specialist = get_engagement_specialist()

    # --- SINGLE COMPREHENSIVE TASK PER AGENT ---
    # This drastically reduces API calls to avoid rate limits on Groq free tier.

    task_strategy = Task(
        description=(
            f"You are analyzing this idea: '{user_idea}'\n\n"
            "Provide the following in your response, clearly labeled:\n"
            "1. TARGET AUDIENCE: Who benefits from this content?\n"
            "2. CORE MESSAGE: The main takeaway in one sentence.\n"
            "3. HOOKS (3 options): Three different opening lines for a LinkedIn post.\n"
            "   - Option A (Value-driven): ...\n"
            "   - Option B (Curiosity gap): ...\n"
            "   - Option C (Controversial): ...\n"
            "4. HASHTAGS (5): Five relevant LinkedIn hashtags."
        ),
        agent=strategist,
        expected_output="A structured response with Target Audience, Core Message, 3 Hooks, and 5 Hashtags."
    )

    task_content = Task(
        description=(
            "Based on the strategy analysis provided, create the following:\n\n"
            "1. LINKEDIN POST: Write a full viral LinkedIn post. Use emojis, proper whitespace, "
            "a strong opening, bullet points for value, and a call-to-action at the end.\n\n"
            "2. LINKEDIN THREAD (5 parts): Write a 5-part LinkedIn thread series on the same topic. "
            "Label each part as 'Thread 1/5:', 'Thread 2/5:', etc."
        ),
        agent=ghostwriter,
        context=[task_strategy],
        expected_output="A full LinkedIn post and a labeled 5-part thread series."
    )

    task_engagement = Task(
        description=(
            "Review the LinkedIn post provided and create:\n\n"
            "1. ENGAGEMENT COMMENTS (3 options): Three comments the author can pin or reply with "
            "to spark conversation. Each should ask a thought-provoking question.\n\n"
            "2. OPTIMIZATION TIPS (3 tips): Three specific, actionable tips to improve the post's "
            "performance on LinkedIn (e.g., best time to post, CTA improvements, formatting)."
        ),
        agent=specialist,
        context=[task_strategy, task_content],
        expected_output="Three engagement comments and three optimization tips."
    )

    crew = Crew(
        agents=[strategist, ghostwriter, specialist],
        tasks=[task_strategy, task_content, task_engagement],
        process=Process.sequential,
        verbose=True
    )

    # Run in a thread to not block the async event loop
    result = await asyncio.to_thread(crew.kickoff)

    # Parse the consolidated outputs for frontend tabs
    strategy_output = task_strategy.output.raw if task_strategy.output else ""
    content_output = task_content.output.raw if task_content.output else ""
    engagement_output = task_engagement.output.raw if task_engagement.output else ""

    # Extract sections intelligently from combined outputs
    post = _extract_section(content_output, "LINKEDIN POST", "LINKEDIN THREAD")
    thread = _extract_section(content_output, "LINKEDIN THREAD", None)
    hooks = _extract_section(strategy_output, "HOOKS", "HASHTAGS")
    hashtags = _extract_section(strategy_output, "HASHTAGS", None)
    analysis = _extract_section(strategy_output, None, "HOOKS") or strategy_output[:500]
    comments = _extract_section(engagement_output, "ENGAGEMENT COMMENTS", "OPTIMIZATION TIPS")
    optimization = _extract_section(engagement_output, "OPTIMIZATION TIPS", None)

    return {
        "analysis": analysis or strategy_output,
        "post": post or content_output,
        "hooks": hooks or strategy_output,
        "thread": thread or content_output,
        "hashtags": hashtags or strategy_output,
        "comments": comments or engagement_output,
        "optimization": optimization or engagement_output,
    }


def _extract_section(text: str, start_marker: str | None, end_marker: str | None) -> str:
    """Extract a section from text between two markers."""
    if not text:
        return ""
    try:
        if start_marker:
            # Find start — look for the number prefix (e.g., "1. HOOKS") or plain label
            idx = -1
            for variant in [f"{start_marker}:", f". {start_marker}", start_marker]:
                idx = text.upper().find(variant.upper())
                if idx != -1:
                    break
            if idx == -1:
                return ""
            text = text[idx:]

        if end_marker:
            end_idx = -1
            for variant in [f"{end_marker}:", f". {end_marker}", end_marker]:
                end_idx = text.upper().find(variant.upper())
                if end_idx != -1:
                    break
            if end_idx != -1:
                text = text[:end_idx]

        return text.strip()
    except Exception:
        return text.strip()
