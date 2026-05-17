from fastapi import APIRouter

router = APIRouter()

@router.get("/challenges")
async def get_challenges():
    return {
        "challenges": [
            {
                "id": "ramadan_detox",
                "title": "Ramadan Digital Detox",
                "description": "Limit screen time to 2 hours daily",
                "participants": 1234,
                "duration_days": 30
            },
            {
                "id": "no_social_media",
                "title": "No Social Media",
                "description": "7 days without social media",
                "participants": 567,
                "duration_days": 7
            }
        ]
    }

@router.post("/challenges/join")
async def join_challenge(challenge_id: str):
    return {
        "success": True,
        "challenge_id": challenge_id,
        "joined_at": "2024-03-12"
    }
