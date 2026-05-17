from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class ScreenTimeLog(BaseModel):
    user_id: str
    date: str
    total_minutes: int
    app_breakdown: dict

@router.post("/screen-time/log")
async def log_screen_time(log: ScreenTimeLog):
    return {
        "success": True,
        "daily_goal": 180,
        "remaining": 180 - log.total_minutes,
        "streak_days": 5
    }

@router.get("/screen-time/{user_id}/stats")
async def get_screen_time_stats(user_id: str):
    return {
        "user_id": user_id,
        "weekly_average": 135,
        "daily_goal": 180,
        "streak_days": 5,
        "best_day": "2024-03-10",
        "best_day_minutes": 45
    }
