from fastapi import APIRouter, HTTPException
from supabase_client import supabase

router = APIRouter()

@router.get("/")
def get_all_courses():
    try:
        response = supabase.table("courses").select("*").eq("is_published", True).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{course_id}")
def get_course(course_id: str):
    try:
        # Fetch the course
        course_response = supabase.table("courses").select("*").eq("id", course_id).execute()
        if not course_response.data:
            raise HTTPException(status_code=404, detail="Course not found")
        
        course = course_response.data[0]
        
        # Fetch learns
        learns_response = supabase.table("course_learns").select("*").eq("course_id", course_id).order("position").execute()
        course["learns"] = learns_response.data
        
        # Fetch instructor
        inst_response = supabase.table("instructors").select("*").eq("course_id", course_id).execute()
        if inst_response.data:
            course["instructor"] = inst_response.data[0]
        else:
            course["instructor"] = None
        
        # Fetch modules
        modules_response = supabase.table("modules").select("*").eq("course_id", course_id).order("position").execute()
        course["modules"] = modules_response.data
        
        # Fetch lessons for those modules
        if modules_response.data:
            module_ids = [m["id"] for m in modules_response.data]
            lessons_response = supabase.table("lessons").select("*").in_("module_id", module_ids).order("position").execute()
            lessons = lessons_response.data
            
            # Group lessons under modules
            for module in course["modules"]:
                module["lessons"] = [l for l in lessons if l["module_id"] == module["id"]]
        
        return course
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
