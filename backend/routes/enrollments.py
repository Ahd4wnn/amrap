from fastapi import APIRouter, Depends, HTTPException
from dependencies import get_current_user
from supabase_client import supabase
from pydantic import BaseModel

router = APIRouter()

class EnrollmentRequest(BaseModel):
    course_id: str

@router.get("/")
def get_enrollments(user: dict = Depends(get_current_user)):
    try:
        user_id = user.id
        
        # Get enrollments for user
        response = supabase.table("enrollments").select("*, courses(*)").eq("user_id", user_id).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/")
def enroll_course(req: EnrollmentRequest, user: dict = Depends(get_current_user)):
    try:
        user_id = user.id
        course_id = req.course_id
        
        # Check if already enrolled
        eval_enroll = supabase.table("enrollments").select("*").eq("user_id", user_id).eq("course_id", course_id).execute()
        if eval_enroll.data and len(eval_enroll.data) > 0:
            raise HTTPException(status_code=400, detail="Already enrolled")
            
        # Get course price
        course_data = supabase.table("courses").select("price").eq("id", course_id).execute()
        if not course_data.data:
            raise HTTPException(status_code=404, detail="Course not found")
            
        price = course_data.data[0]["price"]
        
        # Create demo order
        order_res = supabase.table("orders").insert({
            "user_id": user_id,
            "course_id": course_id,
            "amount": price,
            "status": "paid",
            "payment_id": "demo_payment_" + str(price)
        }).execute()
        
        # Create enrollment
        enrollment_res = supabase.table("enrollments").insert({
            "user_id": user_id,
            "course_id": course_id
        }).execute()
        
        return enrollment_res.data[0]
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
