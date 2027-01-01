# AYTB Maaden Planning — V10.16 Final Pack (Auto OT + 4-Layer Backup)

## Auto OT Calculation
- Normal `D` / `N` / `P` duty: **+3.5 hrs** auto-added
- Friday `D` / `N` / `P` duty: **+11.5 hrs** auto-added
- Highlighted amber/gold **OT Hrs** column in 1-31 Attendance Matrix
- **Editable override** per worker per month (stored in `state.otOverrides`)

## 4-Layer Backup System
1. **Layer 1 (Local):** `localStorage` (`AYTB_MAADEN_GOLD_PLANNER_FULL_V2`) + `sessionStorage` + `window.name` mirror
2. **Layer 2 (JSON Snapshot):** App Export/Restore `.json` + `backups/aytb_maaden_4layer_snapshot_2027-01-01_0541.json`
3. **Layer 3 (Cloud Sync):** Firebase RTDB + Google Drive Apps Script webhook (`maaden_latest.json`)
4. **Layer 4 (Archive):** GitHub commits + dated ZIP archive
