"""Turn the curriculum JSON files into compact packs the app bundles.

python3 content/build_packs.py
  in : content/zh_month1.json (more months/languages are added to SOURCES)
  out: src/packs/zh.json   (words, sentences, grammar, missions, days, syllable table)
       src/packs/syllables_zh.json  (every toned Mandarin syllable -> a common character,
                                     used to voice minimal-pair / tone quizzes and to
                                     script the one-time syllable recording)
"""
import json, os, re, sys, unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = {"zh": ["content/zh_month1.json"]}
OUT = os.path.join(ROOT, "src", "packs")


def syllable_table():
    import jieba, pypinyin
    from pypinyin import Style
    dict_path = os.path.join(os.path.dirname(jieba.__file__), "dict.txt")
    best = {}
    with open(dict_path, encoding="utf-8") as f:
        for line in f:
            w, freq, *_ = line.split()
            if len(w) != 1 or not ("\u4e00" <= w <= "\u9fff"):
                continue
            syl = pypinyin.pinyin(w, style=Style.TONE)[0][0]
            num = pypinyin.pinyin(w, style=Style.TONE3, neutral_tone_with_five=True)[0][0]
            if not num[-1:].isdigit() or num.endswith("5"):
                continue
            # a character with one reading only, so the voice can't read it another way (率 = lǜ or shuài)
            single = len(pypinyin.pinyin(w, style=Style.TONE, heteronym=True)[0]) == 1
            score = (single, int(freq))
            if syl not in best or score > best[syl][1]:
                best[syl] = (w, score)
    return {k: v[0] for k, v in sorted(best.items())}


def voice(p, syl):
    """Characters that read a pinyin string, split greedily into syllables (kāfēi -> 咖啡-like 咖+非)."""
    out, i = "", 0
    while i < len(p):
        for j in range(len(p), i, -1):
            if p[i:j] in syl:
                out += syl[p[i:j]]; i = j; break
        else:
            return ""
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    syl = syllable_table()
    with open(os.path.join(OUT, "syllables_zh.json"), "w", encoding="utf-8") as f:
        json.dump(syl, f, ensure_ascii=False, separators=(",", ":"))
    for tl, files in SOURCES.items():
        pack = {"lang": tl, "weeks": [], "words": {}, "sentences": {}, "grammar": {}, "missions": {}, "days": []}
        for rel in files:
            d = json.load(open(os.path.join(ROOT, rel), encoding="utf-8"))
            for k in ("words", "sentences", "grammar", "missions"):
                pack[k].update(d[k])
            for day in d["days"]:
                for q in day["quizzes"]:
                    q.pop("note", None)
                pack["days"].append(day)
        pack["weeks"] = sorted({d["week"] for d in pack["days"]})
        # every syllable a quiz plays on its own must be voiceable
        need = set()
        for day in pack["days"]:
            for q in day["quizzes"]:
                if q["type"] == "minimal_pair":
                    need.update(q["options"])
        byp = {w["pinyin"]: w["hanzi"] for w in pack["words"].values()}
        voiced = {s: byp.get(s) or voice(s, syl) for s in sorted(need)}
        missing = [s for s, v in voiced.items() if not v]
        assert not missing, missing
        pack["syl"] = voiced
        with open(os.path.join(OUT, f"{tl}.json"), "w", encoding="utf-8") as f:
            json.dump(pack, f, ensure_ascii=False, separators=(",", ":"))
        print(tl, "weeks", pack["weeks"], "days", len(pack["days"]), "words", len(pack["words"]),
              "sentences", len(pack["sentences"]), "syllables needed", len(need))
    print("syllable table", len(syl))


if __name__ == "__main__":
    main()
