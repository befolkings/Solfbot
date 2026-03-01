# Pi Verse Mart - Product Requirements Document

## Project Overview
**Name:** Pi Verse Mart  
**Type:** Premium E-commerce Marketplace UI Demo  
**Status:** MVP Complete - V6  
**Last Updated:** 2026-03-01

## Latest Update (V6) - Vevő/Eladó Mód
### Vevő mód:
- ❤️ Szív/kedvenc gomb a termékeken
- 🛒 "Kosárba" gomb
- 🛒 Kosár ikon az alsó menüben

### Eladó mód:
- 👁 Megtekintés szám a szív helyett
- ✏️ "Szerkesztés" gomb a "Kosárba" helyett
- ➕ "+ Hozzáad" gomb az alsó menüben (kiemelt, narancssárga)

## Layout Structure
1. Header (logo, theme toggle, search, favorites, cart)
2. Vevő/Eladó Toggle + Hozzáadás gomb
3. Kategória fülek
4. Kategória cím + Info gomb + Rendezés
5. Termékkártyák (kompakt 16:9, mód-függő gombok)
6. Alsó navigáció (mód-függő, scroll-hide)

## Core Features
✅ Light/Dark témaváltó
✅ Vevő/Eladó mód váltó
✅ Mód-függő UI elemek
✅ Chat oldal
✅ Kategória info modal
✅ Kompakt, átlátszó termékkártyák

## Tech Stack
- React 19 + Context API
- Tailwind CSS + CSS Variables
- Lucide React icons
- Mock data

## History
- V1: Initial MVP
- V2: Dark premium redesign  
- V3: Theme toggle, chat, scroll-hide nav
- V4: Category info modal
- V5: Toggle, compact cards, transparent UI
- V6: Buyer/Seller mode with different UI

## Future
- P1: Backend integration
- P2: Pi payment
