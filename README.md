
# SYSTEM 3.0 — HUNTER PROTOCOL

> Transform your daily life into a progression system.

SYSTEM 3.0 is a personal productivity dashboard inspired by RPG progression systems.

Its purpose is to turn everyday objectives into quests, reward consistency with XP and help users develop their skills.

## Features

- Daily dashboard
- Live clock
- Custom daily planner
- Daily quests
- XP and level progression
- XP debt system for missed quests
- Individual skill progression
- Predefined and customizable skills
- User profiles
- Local storage mode
- Optional Supabase authentication and cloud synchronization
- Built-in rule-based assistant

## Technologies

- HTML
- CSS
- JavaScript
- Supabase (optional cloud backend)

## Installation

### Local mode

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Start creating your quests.

Local mode saves progress in the browser using localStorage.

### Cloud mode with Supabase

1. Create a Supabase project.
2. Open the Supabase SQL Editor.
3. Execute the contents of `schema.sql`.
4. Copy your Supabase project URL.
5. Copy your publishable key.
6. Enter both values in the SYSTEM 3.0 settings.

The database uses Row Level Security (RLS) to restrict access to each user's own data.

**Important:** Never put a Supabase service role key in frontend code.

## Project structure

```text
SYSTEM-3.0/
├── index.html
├── schema.sql
└── README.md
```

## Privacy

- Local mode stores data in the current browser.
- Cloud mode uses Supabase authentication.
- Database access is restricted through Row Level Security policies.

## Roadmap

- [x] Dashboard
- [x] Daily quests
- [x] XP progression
- [x] Skill system
- [x] Local storage
- [x] Supabase database schema
- [ ] Advanced AI assistant
- [ ] Statistics and progress charts
- [ ] More customization

## License

Personal project — SYSTEM 3.0.
