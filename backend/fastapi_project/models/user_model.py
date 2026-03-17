from pydantic import BaseModel
from typing import Optional


class AttendanceRecord(BaseModel):
    """Model for individual course attendance"""
    present: int
    absent: int


class AttendanceData(BaseModel):
    """Model for all attendance data"""
    EC101: Optional[AttendanceRecord] = None
    EN101: Optional[AttendanceRecord] = None
    MA121: Optional[AttendanceRecord] = None
    CY101: Optional[AttendanceRecord] = None
    MB101: Optional[AttendanceRecord] = None
    CE101: Optional[AttendanceRecord] = None
    CS121: Optional[AttendanceRecord] = None
    EE101: Optional[AttendanceRecord] = None
    CS121LAB: Optional[AttendanceRecord] = None
    CY102LAB: Optional[AttendanceRecord] = None
    EE102LAB: Optional[AttendanceRecord] = None