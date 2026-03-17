from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

# Sample attendance data
attendance_data = {
    "EC101": {"present": 15, "absent": 0},
    "EN101": {"present": 14, "absent": 0},
    "MA121": {"present": 13, "absent": 0},
    "CY101": {"present": 21, "absent": 0},
    "MB101": {"present": 7, "absent": 0},
    "CE101": {"present": 7, "absent": 0},
    "CS121": {"present": 11, "absent": 0},
    "EE101": {"present": 12, "absent": 1},
    "CS121LAB": {"present": 7, "absent": 0},
    "CY102LAB": {"present": 5, "absent": 0},
    "EE102LAB": {"present": 5, "absent": 0},
}

class AttendanceUpdate(BaseModel):
    """Request body for updating attendance"""
    present: int = 0
    absent: int = 0

@router.get("/attendance")
async def get_attendance():
    """Get all attendance data"""
    return attendance_data

@router.post("/attendance/{course_code}")
async def update_attendance(course_code: str, update: AttendanceUpdate):
    """Update attendance for a specific course"""
    if course_code in attendance_data:
        attendance_data[course_code]["present"] += update.present
        attendance_data[course_code]["absent"] += update.absent
        return {
            "message": f"Attendance updated for {course_code}",
            "updated_data": attendance_data[course_code]
        }
    else:
        return {"error": f"Course code {course_code} not found"}
