# Storyteller Database

A private, evolving referee's guide for Dungeons & Dragons campaigns. The navigation begins with a Campaign overview, generates act tabs from the selected campaign, and keeps Campaign Builder immediately before the global Assets library.

## Preview

Open `index.html` in a browser, or serve this folder with any static web server. The app uses Supabase email/password authentication and saves campaign data to the configured Supabase project.

## Current scope

- Campaign Builder creates campaigns with a chosen act count and brief summary.
- Existing campaigns can be edited. Reducing the act count hides later acts without deleting their summaries or assets.
- Deleting a campaign removes it from normal views; restore it from Removed campaigns in Campaign Builder, or permanently delete it there. Permanent deletion removes the campaign, its acts and associations, but leaves assets in the library. Reload other open sessions to avoid saving stale campaign data.
- The signed-in user's About text can be edited on the home page and is stored per account in Supabase.
- Act names are editable in Campaign Builder, and selecting a campaign refreshes its act tabs and campaign-specific asset lists.
- Campaign overview shows the selected campaign's editable brief summary and selected asset group (initially `Trial of the Frost Maiden: Main`).
- Act tabs are generated from the active campaign; each has an editable summary and only the assets assigned to that campaign and act.
- Encounter choices in the asset editor are filtered by the selected campaign and act. Encounter assets include an expandable list of linked assets assigned to the same campaign and act; select a linked asset's name to open its library entry.
- Each act page separates encounters from act-level assets. Leave Related encounter empty to place an asset in the Act-level assets section; choosing an encounter links it to that encounter instead.
- Use the up/down buttons on an act page to arrange encounters, act-level assets, and the assets inside an encounter. Each campaign and act has its own order; new associations appear at the end until arranged. The Campaign page lists encounters in this same order, act by act; an encounter assigned to several acts appears in each position, and other assets follow.
- The initial campaign's encounters are stored as `Encounter` assets and appear under their respective acts.
- Assets include campaign, group, act, related encounter, notes, audio/video links, and image URL, with search and filters for type, campaign, group, act, and encounter.
- An asset can have multiple campaign/act/encounter associations. Its details and group are shared across all associations. Assets with no active associations appear as Unassigned in the library. Removed campaigns' associations are hidden but return when the campaign is restored.
- Map Viewer lists Map assets assigned to the selected campaign and can filter their associations by encounter. Open a map from the viewer or use **In Map Viewer** on an act-level Map asset to place, edit, or remove pins linked to any other asset. Pins are scoped to that map and campaign, including across all its encounter associations. Archived campaigns retain their pins; permanently deleting a campaign, map, or linked asset deletes its affected pins.
- Map images are hosted externally and must use a direct HTTP(S) image URL accessible to the browser. Pin positions are percentages of the displayed image; replacing an image with a different layout may require moving its pins. Anyone with a public image URL can access that image independently of the app.
- Campaigns, act summaries, encounter statuses, and assets sync to Supabase after sign-in. A local browser cache is kept for resilience; another device loads the cloud data when signed in.
- `supabase-config.js` contains the Supabase project URL and publishable key. The key is designed for browser use; never put a `secret` or `service_role` key in this file.
- The initial schema and owner-only Row Level Security policies are in `supabase/migrations/20261222000000_initial_campaign_schema.sql`. Apply this migration in the Supabase SQL Editor first. Anonymous access is denied; signed-in users can access only campaigns they own.
- Apply `supabase/migrations/20261223000000_campaign_archive_and_account_settings.sql` after the initial schema and before deploying the campaign archive and About features. It adds account-scoped settings protected by Row Level Security.
- Apply `supabase/migrations/20261223010000_shared_assets.sql` before deploying shared assets. It copies existing assets and associations, including archived campaigns, to owner-protected tables and leaves the original table as a read-only backup. Pause editing in all browser sessions during this migration and deployment; older app versions cannot save asset changes afterward. Reload all sessions once the new site is deployed.
- Apply `supabase/migrations/20261227000000_asset_assignment_order.sql` before deploying asset ordering. Reload all open sessions after deployment so older versions do not overwrite ordering changes.
- Apply `supabase/migrations/20261227010000_map_pins.sql` before deploying Map Viewer. It adds owner-protected map pins; existing campaigns and assets are unchanged.
- Apply `supabase/migrations/20261230000000_npc_stat_block.sql` before deploying NPC and Monster stat blocks. It adds an empty `stats` column to assets. Reload all open sessions after deployment.
- In Supabase **Authentication → URL Configuration**, set the Site URL and add the exact origin used to open this app to the Redirect URLs list. Account confirmation links return to that origin.
- On the first sign-in, if the cloud database is uninitialized, the app imports this browser's saved campaigns and assets. Once initialized, cloud data takes precedence, including an empty campaign list; older browser data is preserved locally and can be downloaded from the app.
- Cloud edits sync automatically, but live updates between simultaneously open browser sessions are not enabled yet; reload the other session to fetch the latest data.
- Responsive layout for desktop and mobile.

Maps, NPC records and portraits, session logs, equipment, spells, monsters, media uploads, and player-specific permissions are planned for later feature work. Images currently use URLs rather than file uploads. The private GitHub repository protects the source code; the site still needs to be deployed to a hosting provider to be available online.
