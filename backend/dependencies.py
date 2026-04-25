from fastapi import Header, HTTPException
from supabase_client import supabase

async def get_current_user(authorization: str = Header(...)):
    try:
        if not authorization.startswith("Bearer "):
            raise Exception("Invalid header format")
            
        token = authorization.replace("Bearer ", "")
        user_response = supabase.auth.get_user(token)
        
        if not user_response or not user_response.user:
            raise Exception("User not found or token invalid")
            
        return user_response.user
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
