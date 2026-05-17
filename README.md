# Rawda - Digital Detox for Ramadan

## Overview

Rawda is a digital wellness app designed for Ramadan. It helps users reduce screen time, focus on spiritual reflection, and maintain healthy digital habits during the holy month.

## Problem Statement

Ramadan is a time for spiritual reflection and disconnection from worldly distractions. However, digital addiction makes this difficult. Existing digital wellness apps lack Ramadan-specific features and cultural context.

## Solution

A Ramadan-focused digital detox app that:
- Tracks screen time with Ramadan context
- Provides prayer time-based reminders
- Offers spiritual reflection prompts
- Includes community challenges
- Respects fasting hours
- Encourages meaningful offline activities

## Tech Stack

### Mobile App (React Native)
- **React Native** with Expo
- **React Navigation** - Navigation
- **AsyncStorage** - Local storage
- **Expo Notifications** - Push notifications
- **React Native Chart Kit** - Visualizations

### Backend (Python)
- **FastAPI** - API framework
- **PostgreSQL** - Data storage
- **Redis** - Caching
- **Prayer Times API** - Islamic prayer times

## Installation

### Mobile App

```bash
cd mobile-app
npm install
npx expo start
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Project Structure

```
rawda/
├── mobile-app/
│   ├── App.tsx
│   ├── src/
│   │   ├── screens/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ScreenTime.tsx
│   │   │   ├── Reflections.tsx
│   │   │   ├── Challenges.tsx
│   │   │   └── Settings.tsx
│   │   ├── components/
│   │   │   ├── PrayerTimes.tsx
│   │   │   ├── ProgressRing.tsx
│   │   │   └── ActivityCard.tsx
│   │   └── navigation/
│   │       └── AppNavigator.tsx
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   ├── screen_time.py
│   │   │   ├── reflections.py
│   │   │   └── challenges.py
│   │   └── db/
│   │       └── models.py
│   └── requirements.txt
└── README.md
```

## Features

### Screen Time Tracking
- Daily screen time monitoring
- App usage breakdown
- Fasting hour analysis
- Week-over-week comparison
- Goal setting and tracking

### Prayer Integration
- Automatic prayer time detection
- Pre-prayer reminders
- Digital quiet hours during prayers
- Post-prayer reflection prompts

### Spiritual Reflections
- Daily reflection prompts
- Journal entries
- Quran verses for contemplation
- Hadith for inspiration
- Progress tracking

### Community Challenges
- Group detox challenges
- Leaderboards (optional)
- Achievement badges
- Family challenges
- Mosque community integration

### Offline Activities
- Suggested offline activities
- Reading tracker
- Quran reading goals
- Family time suggestions
- Volunteer opportunities

## API Documentation

### Log Screen Time

**POST** `/api/screen-time/log`

```json
{
  "user_id": "user_123",
  "date": "2024-03-12",
  "total_minutes": 120,
  "app_breakdown": {
    "social_media": 60,
    "entertainment": 40,
    "productivity": 20
  }
}
```

**Response:**

```json
{
  "success": true,
  "daily_goal": 180,
  "remaining": 60,
  "streak_days": 5
}
```

### Get Reflection Prompts

**GET** `/api/reflections/daily`

**Response:**

```json
{
  "prompt": "Reflect on a moment of gratitude today",
  "verse": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ",
  "hadith": "The best among you are those who have the best manners"
}
```

## Contributing

### For Designers
- Improve UI/UX for Arabic users
- Add cultural illustrations
- Create achievement badges
- Design onboarding flows

### For Developers
- Add more prayer calculation methods
- Improve notification accuracy
- Add offline support
- Create widgets

### For Content Creators
- Contribute reflection prompts
- Add Quran verses
- Provide Hadith translations
- Create activity suggestions

## License

MIT License - See LICENSE file for details

## Target Users

- Muslims observing Ramadan
- Families wanting to reduce screen time
- Students seeking digital balance
- Professionals needing focus
- Anyone wanting spiritual growth

## Privacy & Data

- All data stored locally by default
- Optional cloud sync with encryption
- No data sold to third parties
- GDPR compliant
- User can delete all data anytime

## Performance

- **Screen Time Tracking**: Minimal battery impact
- **Notifications**: Efficient scheduling
- **Data Sync**: < 1 second
- **App Size**: < 50MB

## Roadmap

- [ ] Apple Watch and Wear OS support
- [ ] Family sharing features
- [ ] Integration with smart home devices
- [ ] AI-powered activity suggestions
- [ ] Multi-language support (Urdu, Farsi, Turkish)
- [ ] Hajj and Umrah modes

## Contact

- GitHub: https://github.com/Wsh7Ash/rawda
- Issues: https://github.com/Wsh7Ash/rawda/issues

## Acknowledgments

- Prayer Times API providers
- Islamic content contributors
- Digital wellness researchers
- Ramadan community feedback
- Open-source contributors
