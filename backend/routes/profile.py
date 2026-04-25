from fastapi import APIRouter, Depends, HTTPException
from dependencies import get_current_user
from supabase_client import supabase
from pydantic import BaseModel

router = APIRouter()

class ProfileUpdate(BaseModel):
    full_name: str
    avatar_url: str = None

@router.get("/")
def get_profile(user: dict = Depends(get_current_user)):
    try:
        response = supabase.table("profiles").select("*").eq("id", user.id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Profile not found")
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch("/")
def update_profile(req: ProfileUpdate, user: dict = Depends(get_current_user)):
    try:
        update_data = {"full_name": req.full_name}
        if req.avatar_url is not None:
            update_data["avatar_url"] = req.avatar_url
            
        response = supabase.table("profiles").update(update_data).eq("id", user.id).execute()
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
