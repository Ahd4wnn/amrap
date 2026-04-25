from fastapi import APIRouter

router = APIRouter()

# Current auth functionalities are largely handled client-side using Supabase standard SDKs
# Can be expanded for server-side cookie management and OAuth bounds later.

@router.get("/status")
def auth_status():
    return {"status": "ok", "message": "Auth router initialized."}
