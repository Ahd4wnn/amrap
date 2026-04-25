import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

url: str = os.environ.get("SUPABASE_URL", "none")
key: str = os.environ.get("SUPABASE_KEY", "none")

# Initialize supabase only if credentials are set
if url != "none" and key != "none":
    supabase: Client = create_client(url, key)
else:
    # Dummy to prevent immediate crash if env vars are undefined
    supabase = None
