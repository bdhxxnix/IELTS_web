"""Generate compact offline vocabulary notes. Pass the dict directory of wordnet-db (WordNet 3.1)."""
import collections
import json
import difflib
import pathlib
import re
import sys

root = pathlib.Path(sys.argv[1])
target = pathlib.Path("public/dictation")
source = next(pathlib.Path("wanglu-dictation-app").glob("*v5.html")).read_text()
units = json.JSONDecoder().raw_decode(source.split("const VOCAB = ")[1])[0]
synsets = {}
links = collections.defaultdict(list)
tags = collections.defaultdict(list)
for name in ["noun", "adj", "verb", "adv"]:
    for line in (root / ("data." + name)).read_text().splitlines():
        if line.startswith(" "):
            continue
        fields = line.split("|")[0].split()
        pos = fields[2].replace("s", "a")
        end = 4 + 2 * int(fields[3], 16)
        words = [w.split("(")[0].replace("_", " ").lower() for w in fields[4:end:2]]
        synsets[pos, fields[0]] = words
        for w in words:
            if pos not in tags[w]:
                tags[w].append(pos)
        for i in range(end + 1, end + 1 + 4 * int(fields[end]), 4):
            relation, offset, tag, pair = fields[i:i + 4]
            if relation in ("+", "\\") and pair != "0000":
                links[words[int(pair[:2], 16)-1]].append((tag, offset, int(pair[2:], 16)-1))

def base(w):
    if w in tags:
        return w
    for suffix, ending in [("ies","y"), ("s",""), ("es",""), ("ing",""), ("ing","e"), ("ed",""), ("ed","e"), ("'s","")]:
        if w.endswith(suffix) and w[:-len(suffix)] + ending in tags:
            return w[:-len(suffix)] + ending
    return w

examples = {}
keys = {x["w"].lower() for group in units.values() for x in group}
for path in sorted(pathlib.Path("public/exam").glob("[0-9]*.json")):
    data = json.loads(path.read_text())
    passages = data if isinstance(data,list) else [data.get(k,[]) for k in ("r1a","r2a","r3a")]
    for part in passages:
        for line in part:
            if not isinstance(line,str):
                continue
            line = re.sub(r"^.{1,30}?: +", "", line)
            for s in re.split(r"(?<=[.!?]) +", line):
                if not (24 <= len(s) <= 116 and s[0].isupper() and s[-1] in ".?!" and not re.search(r"[{}<>@]|Q\d|\.{2}", s)):
                    continue
                tokens = s.lower().rstrip(".?!").split()
                for i in range(len(tokens)):
                    for n in range(1,min(5,len(tokens)-i)+1):
                        key = " ".join(tokens[i:i+n]).strip(",;:")
                        if key in keys and abs(len(s)-64)<abs(len(examples.get(key," "*200))-64):
                            examples[key] = s
notes = {}
for key in sorted(keys):
    lemma = base(key)
    roots = [lemma] if lemma in tags else [base(w) for w in key.split() if len(w)>3]
    family = []
    for w in roots:
        if w != key and w in tags:
            family.append(w)
        for tag,offset,index in links[w]:
            other = synsets[tag,offset][index]
            if other != key and other not in family and other[:2]==w[:2]:
                family.append(other)
    notes[key] = ["".join(tags[lemma]),family[:4],examples.get(key,"")]
for line in pathlib.Path("scripts/dictation-examples.txt").read_text().splitlines():
    key, tag, family, example = line.split("|")
    notes[key] = [tag, family.split(), example]
# For items without a natural sentence, contrast similar spellings from the course.
adjectives = set("all-in cheaper cleanest environmentally-friendly government-funded hard-wearing hard-working heavier highly-trained lactose-free mid-range non-active off-peak purest roadworthy second-hand self-funded seven-screen short-sighted situational stronger triangle-shaped".split())
def grams(w):
    return set(zip(w,w[1:]))

index = collections.defaultdict(set)
forms = {w:grams(w) for w in keys if re.fullmatch("[a-z -]+",w)}
for w, pairs in forms.items():
    for pair in pairs:
        index[pair].add(w)
for key, values in notes.items():
    if not values[0] and " " not in key:
        values[0] = "a" if key in adjectives else "n"
    contrast = ""
    if not values[2]:
        pairs = grams(key)
        candidates = set().union(*(index[p] for p in pairs))
        candidates.discard(key)
        def rank(w):
            overlap = len(pairs & forms[w])
            return (-overlap / len(pairs | forms[w]),w)
        best = sorted(candidates,key=rank)[:12]
        matches = difflib.get_close_matches(key,best,n=1,cutoff=.58)
        contrast = matches[0] if matches else ""
    values.append(contrast)
print(len(notes),len(examples),sum(bool(x[1]) for x in notes.values()))
(target/"notes.json").write_text(json.dumps(notes,ensure_ascii=False,separators=(",",":"))+"\n")
license_lines = (root/"data.noun").read_text().splitlines()[:29]
(target/"wordnet-license.txt").write_text("\n".join(re.sub(r"^\s*\d+ ?", "", x).rstrip() for x in license_lines)+"\n")
