# Frost Maiden Campaign Guide

A private, evolving referee's guide for Dungeons & Dragons campaigns. The navigation begins with a Campaign overview, generates act tabs from the selected campaign, and keeps Campaign Builder immediately before the global Assets library.

## Preview

Open `index.html` in a browser, or serve this folder with any static web server. The current prototype is front-end only: encounter status changes are stored in the browser's local storage. They are not shared across devices or collaborators.

## Current scope

- Campaign Builder creates campaigns with a chosen act count and brief summary.
- Existing campaigns can be edited. Reducing the act count hides later acts without deleting their summaries or assets.
- Campaign overview shows the selected campaign's editable brief summary and selected asset group (initially `Trial of the Frost Maiden: Main`).
- Act tabs are generated from the active campaign; each has an editable summary and the assets assigned to that act.
- The initial campaign's encounters are stored as `Encounter` assets and appear under their respective acts.
- Assets include campaign, group, act, related encounter, notes, audio/video links, and image URL, with search and filters for type, campaign, group, act, and encounter.
- Campaigns, summaries, encounter statuses, and assets are stored in the current browser's local storage; they are not synced across devices or collaborators.
- Supabase is the planned shared data backend; an account and project must be created before the app can be connected to it.
- Responsive layout for desktop and mobile.

Maps, NPC records and portraits, session logs, equipment, spells, monsters, media uploads, player accounts, and referee/player permissions are planned for later feature work. Images currently use URLs rather than file uploads. The private GitHub repository protects the source code, but this prototype does not yet include sign-in, online hosting, or player-specific access. Browser-saved content is local to that browser and is not protected by the repository's privacy. Do not put sensitive player information in the prototype.
