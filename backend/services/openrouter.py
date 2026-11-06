import os
import requests
from dotenv import load_dotenv

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"


def ask_llm(prompt: str, model: str = "nvidia/nemotron-3.5-super-vl:free") -> str:
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
    }

    payload = {
        "model": model,
        "messages": [
            {"role": "user", "content": prompt}
        ]
    }

    response = requests.post(
        OPENROUTER_URL,
        headers=headers,
        json=payload,
        timeout=60
    )

    # helpful for debugging
    print("OpenRouter status:", response.status_code)
    print("OpenRouter response:", response.text)

    response.raise_for_status()

    data = response.json()

    # defensive parsing
    if "choices" not in data:
        raise ValueError(f"Unexpected OpenRouter response: {data}")

    return data["choices"][0]["message"]["content"]