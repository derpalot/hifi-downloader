# Hifi Downloader 95

A self-hosted Windows 95-styled app for downloading FLAC files from Tidal.

![Album screen](public/album-screen.png)

[Interface demo](https://hifi-95-demo.vercel.app/) (free tidal account, no Tidal downloads available)

## Disclaimer
Before you use this: This is an unofficial project, not affiliated with or endorsed by Tidal. Downloading tracks with it may breach Tidal's terms and copyright law, and could get your account suspended. A Premium subscription does not give you permission to keep or share copies.

## Features
- Search, plus artist and album lookup
- Track and album downloads
- Lyrics included in downloads

## Tech Stack
- **Frontend**: React, styled with Tailwind CSS and [React95](https://github.com/React95/React95)
- **Backend**: Node.js and TypeScript

## Prerequisites
- Tidal Premium subscription
- [hifi-api](https://github.com/binimum/hifi-api)
- Node.js (v26)

#### Step 1. Clone the repository

```bash
git clone https://github.com/derpalot/hifi-downloader.git
cd hifi-downloader
```

#### Step 2. Set up [hifi-api](https://github.com/binimum/hifi-api) 

- Follow the hifi-api README to set it up with your Tidal Premium account, then start it and note its address.

#### Step 3. Configure the server

```bash
cp server/.env.example server/.env
```

Set `HIFI_API_URL` to your hifi-api address, e.g. `http://localhost:8000`.

#### Step 4. Install dependencies and build application from the root directory

```bash
npm run build:all
```

#### Step 5. Start the application

```bash
npm start
```

#### Step 6. In your browser, open the application at the address provided by npm

![Homepage](public/homepage.png)

## API
| Method | Route | Description |
|---|---|---|
| GET | `/` | Status check |
| GET | `/search?q=&type=&limit=&offset=` | Search |
| GET | `/artist/:id` | Artist details |
| GET | `/album/:id` | Album details |
| HEAD | `/download/:type/:id` | Check a download is available |
| GET | `/download/:type/:id` | Download the ZIP (`TRACK` or `ALBUM`) with lyrics if applicable |
