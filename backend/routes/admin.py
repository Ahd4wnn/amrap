from fastapi import APIRouter, Depends, HTTPException, Query
from dependencies import get_current_user
from supabase_client import supabase

router = APIRouter()

# Admin verification dependency wrapper
def verify_admin(user: dict = Depends(get_current_user)):
    try:
        is_admin_check = supabase.table("profiles").select("is_admin").eq("id", user.id).execute()
        if not is_admin_check.data or not is_admin_check.data[0].get("is_admin"):
            raise HTTPException(status_code=403, detail="Not authorized as admin")
        return user
    except Exception as e:
        raise HTTPException(status_code=403, detail="Not authorized as admin")

@router.get("/stats")
def get_admin_stats(admin_user: dict = Depends(verify_admin)):
    try:
        users = supabase.table("profiles").select("id", count="exact").execute()
        orders = supabase.table("orders").select("amount", count="exact").eq("status", "paid").execute()
        enrollments = supabase.table("enrollments").select("id", count="exact").execute()
        
        total_rev = sum([o["amount"] for o in orders.data]) if orders.data else 0
        total_rev_formatted = total_rev / 100 # from paise
        
        # Fake mock data array representing structural graph rendering bounds
        mock_charts = [
            {"month": "Nov", "revenue": 10200},
            {"month": "Dec", "revenue": 14000},
            {"month": "Jan", "revenue": 12500},
            {"month": "Feb", "revenue": 18000},
            {"month": "Mar", "revenue": 21000},
            {"month": "Apr", "revenue": total_rev_formatted}
        ]
        
        return {
            "mrr": 55000, # Fake MRR 
            "total_revenue": total_rev_formatted,
            "total_users": users.count or 0,
            "total_enrollments": enrollments.count or 0,
            "revenue_by_month": mock_charts
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/users")
def get_admin_users(page: int = Query(1), limit: int = Query(10), admin_user: dict = Depends(verify_admin)):
    try:
        offset = (page - 1) * limit
        # Simple implementation. Actual implementation would likely require joins or post-processing for enrollment counts
        profiles = supabase.table("profiles").select("*").range(offset, offset + limit - 1).execute()
        return profiles.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/courses")
def get_admin_courses(admin_user: dict = Depends(verify_admin)):
    try:
        courses = supabase.table("courses").select("*").execute()
        return courses.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/orders")
def get_admin_orders(admin_user: dict = Depends(verify_admin)):
    try:
        # Note: Real implementation would join profiles and courses
        orders = supabase.table("orders").select("*, profiles(full_name), courses(title)").execute()
        return orders.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch("/courses/{course_id}")
def toggle_publish(course_id: str, is_published: bool, admin_user: dict = Depends(verify_admin)):
    try:
        resp = supabase.table("courses").update({"is_published": is_published}).eq("id", course_id).execute()
        return resp.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
