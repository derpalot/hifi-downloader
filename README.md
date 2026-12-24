Hifi Downloader 95
A FLAC downloader from Tidal with window95 aesthetics.

## Features
- Seach, plus artist and album lookup
- Track and album downloads, streamed as a ZIP
- Lyrics included with download if available

## Tech Stack
Frontend: React, styled with Tailwind CSS.
Backend: Node.js and TypeScript.

Node.js     - Runtime
Typescript  - Language
Tailwind    - CSS
Integrations and libraries: the Tidal API, and yazl for streaming ZIPs.

## Prerequisits
- Tidal Premium Subscription
- Hifi-API (https://github.com/binimum/hifi-api)
- FFMpeg (v n9.1)
- Node.js (v26.15.1)

Clone the repository
git clone https://github.com
cd hifi-downloader

install npm dependencies
npm install

3. Setup Hifi-API with your tidal account

4. Copy the environment variables to .env and change the values to fit with hifi-api

5. Start the Hifi API

6. Run the server

open in your browser
https://localhost:5173 or whatever it says it says

## API
| Method | Route | Description |
|---|---|---|
| GET | `/` | Status check |
| GET | `/search?q=&type=&limit=&offset=` | Search {type='ARTIST'|'ALBUM'|'TRACK'} |
| GET | `/artist/:id` | Artist details |
| GET | `/album/:id` | Album details |
| HEAD | `/download/:type/:id` | Check a download is available |
| GET | `/download/:type/:id` | Download the ZIP (`TRACK` or `ALBUM`) with lyrics if applicable |

## Disclaimer
For educational purposes. Not affiliated with Tidal. Downloading content may breach Tidal's terms and copyright law.
