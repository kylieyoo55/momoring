"""Write the recording script for every toned Mandarin syllable.

python3 content/audio/make_script.py
-> content/audio/zh_batches.json  [{"batch": "zh_01", "items": [["mā","妈"], ...], "text": "妈。\n麻。\n..."}]
-> content/audio/zh_script.txt     the same text, one batch per block, to paste into ElevenLabs

Each batch is one generation (about 60 syllables). Every character ends with "。" on its own line,
so the voice leaves a clear pause that split_syllables.py cuts on.
"""
import json, os, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
syl = json.load(open(os.path.join(ROOT, "src/packs/syllables_zh.json"), encoding="utf-8"))

def base(p):
    return unicodedata.normalize("NFD", p).encode("ascii", "ignore").decode().replace("u\u0308", "v")

# keep the four tones of one syllable together (mā má mǎ mà) so they sound consistent
items = sorted(syl.items(), key=lambda kv: (base(kv[0]), kv[0]))
SIZE = 60
batches = []
for i in range(0, len(items), SIZE):
    chunk = items[i:i + SIZE]
    batches.append({"batch": f"zh_{len(batches) + 1:02d}", "items": [list(x) for x in chunk], "text": "\n".join(f"{c}。" for _, c in chunk)})
json.dump(batches, open(os.path.join(HERE, "zh_batches.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
with open(os.path.join(HERE, "zh_script.txt"), "w", encoding="utf-8") as f:
    for b in batches:
        f.write(f"### {b['batch']} ({len(b['items'])})\n{b['text']}\n\n")
print(len(items), "syllables in", len(batches), "batches,", sum(len(b["text"]) for b in batches), "characters")
