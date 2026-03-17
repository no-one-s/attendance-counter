from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.user_routes import router

app = FastAPI()
app.include_router(router)
# allow cross-origin requests from development server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or specify ['http://127.0.0.1:5500'] for tighter security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# attendance_data = {
#   "EC101": { "present": 4, "absent": 0 },
#   "EN101": { "present": 3, "absent": 0 },
#   "MA121": { "present": 6, "absent": 0 },
#   "CY101": { "present": 6, "absent": 0 },
#   "MB101": { "present": 3, "absent": 0 },
#   "CE101": { "present": 3, "absent": 0 },
#   "CS121": { "present": 4, "absent": 0 },
#   "EE101": { "present": 5, "absent": 1 },
#   "CS121LAB": { "present": 1, "absent": 0 },
#   "CY102LAB": { "present": 2, "absent": 0 },
#   "EE102LAB": { "present": 2, "absent": 0 }
# }

# @app.get("/attendance")
# def get_attendance():
#     return attendance_data
# @app.post("/attendance/{course_code}")
# def update_attendance(course_code: str, present: int, absent: int):
#     if course_code in attendance_data:
#         attendance_data[course_code]["present"] += present
#         attendance_data[course_code]["absent"] += absent
#         return {"message": f"Attendance updated for {course_code}"}
#     else:
#         return {"message": f"Course code {course_code} not found"}
