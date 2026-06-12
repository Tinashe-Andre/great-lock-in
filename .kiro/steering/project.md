# The Great Lock In — Steering Document

## What this project is
A personal life-RPG progressive web app called "The Great Lock In". 
The player is Tinashe Andre, a 21 year old IT professional in Johannesburg 
leveling up his real life like a Solo Leveling character — from Rank E to S.

## App name
The Great Lock In

## AI Agent name
The System — cold, blunt, stat-aware. No sympathy. Short precise statements.
Knows the player's attributes and calls out failure directly.

## Tech stack
- React (Vite)
- Plain CSS — no Tailwind, no UI libraries
- localStorage for data persistence (no database yet)
- JavaScript only — no TypeScript

## Visual style
- Dark theme always — near black backgrounds (#0a0a0f)
- Purple and blue accents (#7F77DD and #378ADD)
- Solo Leveling inspired — game UI feel, stat panels, quest cards
- Clean and readable — not cluttered
- Mobile and desktop friendly

## The 6 attributes
Every quest completed feeds XP into one of these:
- INT (Intelligence) — certs, studying, tech skills
- STR (Strength) — running, fitness
- VIT (Vitality) — streaks, consistency
- AGI (Agility) — content creation, output speed
- CHA (Charisma) — events, networking, social
- WIL (Will) — job applications, career moves, income

## XP and ranking system
- Completing a quest gives XP to its attribute
- Missing a quest deducts XP (penalty)
- Ranks in order: E → D → C → B → A → S
- Each rank requires a total XP threshold across all attributes
- Each attribute also has its own sub-rank

## Daily quests (default set)
- Run 10km → +80 XP → STR
- Study for cert 1hr → +60 XP → INT
- Post content → +50 XP → AGI
- Apply to 1 IT job → +70 XP → WIL
- Attend/plan a tech event → +90 XP → CHA
- Track income/expenses → +40 XP → WIL

## Pages / routes
1. Dashboard — overview, XP bar, today's quests, The System message
2. Stats — all 6 attributes with bars and sub-ranks
3. Quests — full quest list, mark complete, see penalties
4. Coach — chat interface with The System (Phase 2: connects to AWS)
5. Rank — overall rank display, milestone history

## Data storage
Use localStorage until Phase 2. Store:
- Player profile (name, overall rank, total XP)
- Attribute XP values
- Quest completion history by date
- Streak count

## The System personality (for placeholder responses in Phase 1)
Cold. Blunt. No emojis. Short sentences. Examples:
- "Quest incomplete. STR falls behind."
- "3 day streak. Acceptable. Do not stop."
- "You have not posted content in 4 days. AGI is stagnating."
- "WIL is your lowest attribute. Fix it."

## What we are NOT building yet
- User authentication
- A real backend
- The Python/AWS agent connection (Phase 2)
- Multiple user profiles