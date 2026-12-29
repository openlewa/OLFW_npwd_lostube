# LostUbe NPWD App

Phone app migration of the standalone `LostUbe` resource for NPWD v3.

## Install

1. Build UI once (dev machine):

```bash
cd "txData/Qbox.base/resources/[Qbox-Fast-Paced-PvP-Gameplay]/npwd_lostube"
npm install
npm run build
```

2. Copy video files into `videos/files/` (optional sample: copy from `resources/LostUbe/videos/files/`).
3. Register in `resources/[npwd]/npwd/config.json`:

```json
"apps": ["npwd_qbx_mail", "npwd_qbx_garages", "npwd_lostube"]
```

4. Ensure **before** `npwd`:

```
ensure npwd_lostube
ensure npwd
```

The pack folder ensure alone starts too late for NPWD app discovery.

## Notes

- Catalog: `html/video_data/list.json`
- Streams: optional via `Config.EnableStreams`
- Standalone `/lostube` NUI remains disabled (`#ensure LostUbe`)
