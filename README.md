# netDisk — Cloud Drive and Live-Streaming Apps

Two full-stack uni-app projects with Egg.js back ends:

| Folder | What it is |
|---|---|
| [`netDisk/`](netDisk) | Cloud-drive app (uni-app): file list, transfers, personal centre |
| [`egg-example/`](egg-example) | Cloud-drive API (Egg.js): accounts, file storage on Aliyun OSS, folders, search, share links |
| [`live-stream/`](live-stream) | Live-streaming app (uni-app): discover, live room, start a stream, coin balance |
| [`live-stream-api/`](live-stream-api) | Live-streaming API (Egg.js): users, rooms, gifts, admin console, RTMP media server, real-time chat |

## Cloud drive

**API endpoints** (`egg-example/app/router.js`):

- Accounts: register, login, logout, used storage size
- Files: upload, list, create folder, rename, delete, remove, search
- Sharing: create a share link, list shares, open a shared link, save a shared file to your own drive

**Stack**: Egg.js, Sequelize + MySQL, Redis, JWT, Aliyun OSS (`egg-oss`), parameter validation.

## Live streaming

- RTMP ingest and playback with **node-media-server**
- Real-time room chat and gifts with **Socket.IO** (`egg-socket.io`)
- SMS verification (Aliyun SMS), WeChat Pay top-ups for the coin balance
- Admin pages rendered with Nunjucks (managers, users, rooms)

**Stack**: Egg.js, Sequelize + MySQL, Redis, JWT, Socket.IO, node-media-server.

## Running Locally

API projects (`egg-example/`, `live-stream-api/`):

```bash
npm install
npx sequelize db:migrate      # create the tables
npm run dev                   # http://localhost:7001
```

Connection settings and secrets are read from environment variables (see `config/config.default.js`):

| Variable | Used by | Default |
|---|---|---|
| `DB_HOST`, `DB_USER`, `DB_PASSWORD` | both APIs | `127.0.0.1`, `root`, empty |
| `REDIS_HOST`, `REDIS_PASSWORD` | both APIs | `127.0.0.1`, empty |
| `JWT_SECRET`, `CRYPTO_SECRET` | both APIs | `change-me` (set your own) |
| `OSS_ACCESS_KEY_ID`, `OSS_ACCESS_KEY_SECRET`, `OSS_BUCKET`, `OSS_ENDPOINT` | cloud drive | empty |
| `MEDIA_SERVER_SECRET`, `SESSION_KEY` | live streaming | `change-me`, `live_session` |
| `SMS_ACCESS_KEY_ID`, `SMS_ACCESS_KEY_SECRET` | live streaming (Aliyun SMS) | empty |

App projects (`netDisk/`, `live-stream/`): open in **HBuilderX** and run to a browser or simulator.
