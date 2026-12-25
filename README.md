#Hifi Downloader 95

A self-hosted Windows 95-styled app for downloading FLAC files from Tidal.

![alt text](public/album-screen.png "Album Screen")
//Demo:[insert link here]

## Features
- Search, plus artist and album lookup
- Track and album downloads
- Lyrics included in downloads

## Tech Stack
- **Frontend**: React, styled with Tailwind CSS and [React95](https://github.com/React95/React95)
- **Backend**: Node.js and TypeScript

## Prerequisits
- Tidal Premium subscription
- [hifi-api](https://github.com/binimum/hifi-api)
- Node.js (v26)

Clone the repository

#### Step 1. Clone the repository

```bash
git clone https://github.com/derpalot/hifi-downloader.git
```

```bash
cd hifi-downloader
```

#### Step 2. Setup [hifi-api](https://github.com/binimum/hifi-api) 

- To be able to download FLAC files you will need a premium tidal account

#### Step 3. Configure the corresponding HIFI_API_URL address in server/.env

```
HIFI_API_URL = {insert address here}
```

#### Step 4. Install dependencies and build application

```bash
npm run build:all
```

#### Step 5. Start the application

```bash
npm start
```

6. Open the application via browser from the address given from npm

## API
| Method | Route | Description |
|---|---|---|
| GET | `/` | Status check |
| GET | `/search?q=&type=&limit=&offset=` | Search |
| GET | `/artist/:id` | Artist details |
| GET | `/album/:id` | Album details |
| HEAD | `/download/:type/:id` | Check a download is available |
| GET | `/download/:type/:id` | Download the ZIP (`TRACK` or `ALBUM`) with lyrics if applicable |

## Disclaimer
For educational purposes. Not affiliated with Tidal. Downloading content may breach Tidal's terms and copyright law.
