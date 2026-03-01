# Pi Verse Mart - Product Requirements Document

## Project Overview
**Name:** Pi Verse Mart  
**Type:** Premium E-commerce Marketplace UI Demo  
**Status:** MVP Complete - V2  
**Last Updated:** 2026-03-01

## User Requirements (Latest)
1. ✅ Világos/sötét téma váltó (világos az alapértelmezett)
2. ✅ Narancssárga aktív gombok
3. ✅ Chat gomb a keresés helyett az alsó menüben
4. ✅ Alsó menü illeszkedik a telefon aljához
5. ✅ Görgetéskor eltűnik az alsó menü

## Design Theme
- **Light Mode (Default):** Clean white/gray with orange accents
- **Dark Mode:** Deep dark with orange accents and gradient orbs
- **Accent Color:** Orange (#f97316)
- **Fonts:** Outfit (primary), Space Grotesk (accents)

## Core Features
✅ Theme toggle (light/dark) in header
✅ Theme toggle card in Profile page
✅ Bottom nav with: Home, Chat, Cart, Profile, Seller
✅ Chat page with message list and conversation view
✅ Nav hides on scroll down, shows on scroll up
✅ Safe area support for modern phones
✅ Orange gradient active states
✅ All original features (products, cart, favorites, etc.)

## Pages
1. **Home** - Products, categories, stats
2. **Chat** - Message list with sellers
3. **Cart** - Shopping cart with summary
4. **Profile** - User info, Pi balance, settings
5. **Seller** - Seller dashboard with stats
6. **Search** - Product search (via header icon)

## Tech Stack
- React 19 with Context API
- Tailwind CSS with CSS Variables
- Lucide React icons
- Mock data (no backend)

## What's Done
- [2026-03-01] Initial MVP
- [2026-03-01] Dark premium redesign
- [2026-03-01] Light/dark toggle, orange theme, chat, scroll-hide nav

## Future Enhancements
- P1: Real-time chat with WebSocket
- P1: Backend integration
- P2: Pi cryptocurrency payment
- P2: Push notifications
