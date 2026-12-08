# DraftEdge — League of Legends Matchup Assistant

A mobile-first Progressive Web App prototype for a focused champion pool:
- Akali mid
- Katarina mid
- Thresh support

## What works in this first prototype
- Searchable lane-opponent input.
- Searchable enemy-team entry (up to five champions).
- Remove individual picks or clear the enemy team.
- Draft summary with rune decision framework, lane-trading reminders, composition threats, and game plan.
- Champion roster and Data Dragon version are loaded from Riot's Data Dragon when online.
- App shell is cached for repeat visits and basic offline use.

## Important prototype limitations
This is the first working interface, not the completed matchup encyclopedia. It does **not** yet contain a fully researched, patch-verified guide for every matchup, live win/pick rates, or automatically updated rune recommendations. The advice is clearly labeled as strategic framework where a matchup-specific guide has not yet been authored. The current draft analysis is not a substitute for verifying the current patch.

The latest Data Dragon version is displayed when available. Riot notes that Data Dragon updates can lag game patches, so the displayed Data Dragon version should not be treated as proof of the live client patch.

## Run locally
You need a local web server (service workers do not work from a `file://` URL). With Python installed, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub + Vercel
1. Create a GitHub account at https://github.com/
2. Create a new **public** repository named `draftedge-lol`.
3. Upload the contents of this folder to the repository root (not the ZIP file itself).
4. Create a Vercel account at https://vercel.com/ and choose **Continue with GitHub**.
5. Import `draftedge-lol`. No build command is needed; the project is static.
6. Deploy. Vercel will provide a website URL.
7. Open that URL in Chrome on Android, then use the browser menu → **Install app** or **Add to Home screen**.

## Updating
Edit the files in GitHub or replace them with a newer project package. Vercel redeploys when the connected repository changes.

## Data and attribution
Champion roster and champion names are requested from Riot Games Data Dragon:
https://developer.riotgames.com/docs/lol
This is an unofficial fan-made tool and is not endorsed by Riot Games.
