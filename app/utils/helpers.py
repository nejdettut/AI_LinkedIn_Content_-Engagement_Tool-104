import re

def clean_text(text: str) -> str:
    # Remove excessive newlines
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def format_as_linkedin(text: str) -> str:
    # Basic formatting to ensure LinkedIn friendliness
    # (e.g., ensuring emojis have spaces around them if needed)
    return text
