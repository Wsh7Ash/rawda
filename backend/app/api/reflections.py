from fastapi import APIRouter

router = APIRouter()

@router.get("/reflections/daily")
async def get_daily_reflection():
    return {
        "prompt": "Reflect on a moment of gratitude today",
        "verse": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ",
        "verse_translation": "And when My servants ask you concerning Me, indeed I am near",
        "verse_reference": "Surah Al-Baqarah 2:186",
        "hadith": "The best among you are those who have the best manners",
        "hadith_source": "Sahih Bukhari"
    }

@router.post("/reflections/save")
async def save_reflection(reflection: dict):
    return {
        "success": True,
        "reflection_id": "ref_123"
    }
