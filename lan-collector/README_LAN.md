# Offline LAN Teacher JSON Collection Guide

Learners click **Teacher LAN Report**, then **Download .json File** to save `kzn_mastery_<learner>.json`.
Reports are also queued in the browser under `localStorage` key `kzn_game_lan_sync_queue_v1`.

Drop the files in a shared folder (e.g. `\\SERVER\Grade5_History_LAN\`) and merge them on the teacher PC:

```python
import glob, json

records = []
for path in glob.glob("lan_dropzone/*.json"):
    with open(path, encoding="utf-8") as f:
        records.append(json.load(f))

records.sort(key=lambda r: r["masteryBreakdown"]["totalScore"], reverse=True)
with open("class_mastery_summary.json", "w", encoding="utf-8") as out:
    json.dump({"collectedCount": len(records), "learners": records}, out, indent=2)
```
