# Solid Personal Dashboard

A single-page SolidJS personal dashboard that brings your essentials—clock, weather, todo list, and motivational quote—together on one responsive page.

## Features

- **Live clock:** updates every second and displays day/date context.
- **Weather lookup:** search by city name with Open-Meteo’s geocoding and current weather APIs plus graceful error handling.
- **Persistent todo list:** add, complete, and remove tasks with browser local storage so the list survives refreshes.
- **Motivational quote deck:** fetches a random quote from the Type.fit API with a manual refresh button.

## Tech Stack

- SolidJS (via Vite) for the frontend.
- Public REST APIs for weather and quotes.
- Browser local storage for todo persistence.

## Getting started

1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Open http://localhost:5173 in your browser.

## Scripts

- `npm run dev` — start a development server with hot module replacement.
- `npm run build` — bundle the app for production.
- `npm run preview` — preview the production build locally.

## API Notes

- Weather data is sourced from the Open-Meteo Geocoding API (`https://geocoding-api.open-meteo.com/v1/search`) and the Current Weather endpoint (`https://api.open-meteo.com/v1/forecast`).
- Quotes come from the public Type.fit API (`https://type.fit/api/quotes`).

## Deployment

This is a static frontend—deploy the contents of the `frontend/dist` directory to any static host (Vercel, Netlify, etc.).
