# Portal SKMKJ Unification Notes

## Current strategy

Use `portal-sekolah-admin` as the SKMKJ front door. Keep each backend app separate until auth, data ownership, and deployment paths are verified.

## Do not merge yet

- `laporan-bertugas`: Next.js + Supabase. Keep server/env split intact.
- `egerak`: Supabase + Telegram Edge Function. Keep Supabase function project intact.
- `kokurikulum-app`: Google Apps Script + Sheets/Drive. Keep Apps Script URL and Sheet workflow intact.
- `attendance-webapp-3ik`: Supabase static PWA. Do not break existing parent `?class=` links.

## Safe shared pieces

- `assets/theme.css`: shared SKMKJ design tokens and utility classes.
- `data/portal-modules.js`: current portal module registry. Keep `key` values aligned with `data-link-key` and Firestore `portalLinkLocks`.

## Current module keys

- `senaraiNama`
- `kehadiranMurid`
- `pibg`
- `kjoGerak`
- `laporanBertugas`
- `linkPbd`
- `analisisPeperiksaan`
- `kokurikulum`

## Validation used

```powershell
node --check "C:\Users\user\Documents\Codex\portal-sekolah-admin\data\portal-modules.js"
git -C "C:\Users\user\Documents\Codex\portal-sekolah-admin" diff --check
```

Smoke tested locally with:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Pages checked:

- `http://127.0.0.1:8765/index.html`
- `http://127.0.0.1:8765/admin.html`
- `http://127.0.0.1:8765/carian-murid.html`

## Rollback

Source-only backup before this pass:

```text
C:\Users\user\Documents\Codex\backups\portal-unify-source-backup-2026-06-07-002039
```
