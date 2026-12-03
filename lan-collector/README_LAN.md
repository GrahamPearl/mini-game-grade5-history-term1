# Offline LAN Teacher JSON Collection Guide (School Network)

This prototype runs **100% offline** in a browser without external internet or cloud APIs.

## How Learners Generate Mastery JSON
1. Learners enter their **Learner Name** and **Class / LAN Room** in the top bar.
2. As they complete tasks in **Tabs 1–4**, mastery points and mastered CAPS concepts are awarded and appended to `localStorage` under `kzn_lan_mastery_queue_v1`.
3. Learners click **Export Teacher JSON** or **Download .JSON File** to save `kzn_mastery_<learner>.json`.

## Collecting JSON Across a School LAN (Zero-Dependency Option)
Teachers on a school PC can run a tiny local folder receiver or drop collected `.json` files into a shared LAN folder (e.g., `\\SERVER\Grade5_Geography_LAN\`) and merge them with a short Python script on the teacher machine:

```python
import glob, json

records = []
for path in glob.glob("lan_dropzone/*.json"):
    with open(path, encoding="utf-8") as f:
        records.append(json.load(f))

with open("class_mastery_summary.json", "w", encoding="utf-8") as out:
    json.dump({"collectedCount": len(records), "learners": records}, out, indent=2)
```