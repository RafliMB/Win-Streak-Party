# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are active members of the Win Streak Party (WSP) Mobile Legends community in Indonesia who return routinely — on mobile or desktop, often on weekday evenings before online Discord voice lobbies — to check official internal event announcements (such as Road to Rank Immortal S43), verify the weekly online mabar schedule, find the right community officers/division leads, and read mabar guides or event recaps.

Secondary users are prospective Mobile Legends players (from casual/Epic up to Mythical Immortal) who land on the site from Discord or WhatsApp invites to verify community rules, register for a 5-stack party, and join the official channels.

## Product Purpose

Win Streak Party (`winstreakparty.my.id`) serves exclusively as the online community hub for WSP **internal events** and **mabar (play-together) activities** (there are NO plans for tournaments or offline activities/kopdar/nobar):
- Surface official internal event announcements (`/event`, e.g., `Road to Rank Immortal (S43)`) clearly without members digging through chat history.
- Keep the weekly online 5-stack push rank, Custom Room Draft Pick, event star-push, and casual mabar schedule easy to scan.
- Document the official community leadership (`Leader`, `Co-Leader`, `Captain 1`, `Captain 2`, `Creative Designer`) and full member roster (`15` registered members: `13 Aktif`, `2 Jarang Login`) so members know who coordinates lobbies, events, and plays each role.
- Publish structured mabar & internal-event guides (`/kegiatan`, `/kegiatan/[slug]`) alongside community illustrations.
- Provide practical member utilities: community rules & FAQ, interactive Member Card PNG generator, and registration submission to Discord via `/api/join` plus direct links to Discord and WhatsApp.

Success means an active member opening the site can immediately see what internal event is running, when the next weekly online mabar session starts, who coordinates it, and what guides/recaps are available — without losing direct access to channels or member onboarding.

## Positioning

An organized, zero-toxic online 5-stack Mobile Legends community hub in Indonesia focused strictly on structured online mabar (assigned 5-lane roles, tier-matched lobbies, Custom Draft Pick practice, and short voice reviews) and internal member events (such as seasonal star-push challenges with WDP rewards), welcoming players from Epic to Mythical Immortal without solo-queue chaos.

## Operating Context

- Language: Indonesian (`id-ID`), casual-warm yet structured community tone.
- Scope boundary: Online mabar and internal member events ONLY — never promise or imply tournaments, brackets, offline meetups, kopdar, cafes, or MPL watch parties.
- Channels: WhatsApp group (official live invite) and Discord voice/text server (lobby check-in and role assignment).
- Devices: Mixed mobile and desktop.

## Capabilities and Constraints

- Existing routes: `/` (community hub), `/event` (internal event announcements), `/hero` (133-hero MLBB hub with separate **Profil & Build Hero** and **Counter Hero** menus), `/kegiatan` (mabar & event guides archive), `/kegiatan/[slug]` (article detail), `/404`, and server-rendered `POST /api/join` (Discord webhook integration via `DISCORD_WEBHOOK_URL`).
- Existing client capabilities: sticky horizontal marquee event announcement bar with pause/play control, interactive lane schedule filter, interactive member roster status filter, Canvas-based WSP Member Card PNG generator, Light/Dark theme toggle with circular View Transitions reveal, and JSON-LD structured data.
- Deployment target: Vercel (`@astrojs/vercel`, Node `24.x`) with static prerendered pages (`output: 'static'` and `prerender = false` on `/api/join`).

## Brand Commitments

- Community name: `Win Streak Party` (`WSP`), domain `winstreakparty.my.id`.
- Brand subtitle displays the upcoming event theme: `"Road to Rank Immortal (S43)"` (replaces the retired slogan `"Permabaran yang mantap"`).
- Existing brand assets in repository: `public/images/brand/wsp-logo-mark.png`, `public/images/brand/wsp-logo-light.png`, `public/images/brand/wsp-logo-original.png`, `public/og-wsp.png`, and the 5 official Mobile Legends lane icons (`public/images/roles/{exp,gold,jungle,mid,roam}.png`).
- Confirmed official WhatsApp group URL: `https://chat.whatsapp.com/BqTa9sYNuk06h5tEfM6LXf?s=cl&p=a&iam=2`.
- Binding logo commitment (confirmed): Always use the exact original `public/images/brand/wsp-logo-mark.png` without altering its Gold (`#FBB03B`) and Deep Indigo (`#1B1464`) colors.

## Evidence on Hand

- Structured community data in `src/data/community.ts`: `communityInfo`, `activeRoles`, `pillars`, `communityLeaders` (5 official officers: Fino / `Lith Berbahaya.`, Rafli / `Ken Berbahaya.`, Ervan / `Rᴇɪnᴀ✧`, Aril / `Chilled.`, Ali / `MasAlleennn`), `communityMembers` (15 real registered members: 13 `Aktif`, 2 `Jarang Login`), `activities` (3 online programs: Mabar & Push Rank, Custom Room & Review, Event Internal Member), `weeklySchedule` (4 online weekly slots), `communityRulesFaq` (5 items), `communityEvents` (1 real official internal event: `Road to Rank Immortal (S43)` using official transparent `mythical-immortal-rank.png`), and member form options.
- One official Markdown guide in `src/content/kegiatan/`:
  - `src/content/kegiatan/panduan-event-road-to-rank-immortal-s43.md`
- Brand and visual assets: plain white WSP logo (`public/images/brand/wsp-logo-white.png`, bare without background badge), official transparent `mythical-immortal-rank.{png,webp}` (`468×468`), and 5 official Mobile Legends lane icons (`public/images/roles/{exp,gold,jungle,mid,roam}.png`). All dummy activity photos and placeholder recaps have been removed.
- Hero Database & Official Assets (`src/data/heroes.ts`, `src/data/hero-profiles.ts`, `src/data/hero-counters.ts`, `src/data/mlbb-assets.ts`, `public/data/hero-skills.json`): complete Official Server MLBB roster (`#1 Miya` – `#133 Hirara`) with 133 circular portraits (`public/images/heroes/`), 133 widescreen full splash arts (`public/images/heroes/art/`), 551 official passive & skill icons (`public/images/skills/`), 51 official item icons (`public/images/items/`), and 11 battle spell icons (`public/images/spells/`).
- Explicit absences (do NOT fabricate): member tiers, win-rate/match statistics, member bios/mottos, tournament champion tables or real brackets, verified member headshots, third-party testimonials, confirmed cafe venue addresses, and real Discord invite / admin WhatsApp number (currently marked placeholder in `src/data/community.ts`).

## Product Principles

1. **Routine utility first**: Active members should spot open events, the next weekly session, responsible officers, and fresh recaps immediately instead of scrolling past generic recruitment fluff.
2. **Honesty about placeholders**: Clearly preserve or label example schedules, sample officers, and illustrative recaps; never invent member counts, match stats, or winners.
3. **Structured without intimidation**: Reflect real MLBB team coordination (5 roles, tier brackets, Custom Draft Pick) while keeping the atmosphere welcoming and zero-toxic across all ranks.
4. **Channel-connected hub**: Treat the website as the organized anchor that points smoothly back into live Discord voice lobbies and the official WhatsApp group.
