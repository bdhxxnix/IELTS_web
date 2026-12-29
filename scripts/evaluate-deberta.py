"""Local evaluation only. See essay-model.md for model files and environment."""
import csv
import json
import random
import statistics
import sys
from pathlib import Path

import torch
from safetensors.torch import load_file
from transformers import DebertaV2Config, DebertaV2Model, PreTrainedTokenizerFast


def load_scorer(folder):
  # Use the published architecture with standard library components.
  # No downloaded model code or pickle files are executed.
  tokenizer = PreTrainedTokenizerFast(tokenizer_file=str(folder / "tokenizer.json"), pad_token="[PAD]")
  config = DebertaV2Config.from_json_file(str(folder / "config.json"))
  weights = load_file(str(folder / "model.safetensors"))
  encoder = DebertaV2Model(config)
  encoder.load_state_dict({
    key.removeprefix("deberta.").replace(".beta", ".bias").replace(".gamma", ".weight"): value
    for key, value in weights.items() if key.startswith("deberta.")
  })
  encoder.eval()

  def linear(x, name):
    return torch.nn.functional.linear(x, weights[name + ".weight"], weights[name + ".bias"])

  @torch.inference_mode()
  def score(prompt, essay):
    ids = tokenizer(prompt, essay, return_tensors="pt", truncation=True, max_length=512)["input_ids"]
    hidden = encoder(input_ids=ids, attention_mask=torch.ones_like(ids)).last_hidden_state[0]
    # Match the original scorer's full-sequence fallback for a missing separator.
    separators = (ids[0] == config.sep_token_id).nonzero()
    if len(separators) and separators[0].item() + 1 < len(hidden):
      hidden = hidden[separators[0].item() + 1:]
    attention = torch.softmax(linear(hidden, "attention_pooling.attention"), dim=0)
    pooled = (attention * hidden).sum(0)
    shared = torch.nn.functional.gelu(linear(pooled, "shared_proj.0"))
    values = []
    for key in ["ta", "cc", "lr", "gra"]:
      prefix = "head_" + key + ".net."
      mid = torch.nn.functional.gelu(linear(shared, prefix + "0"))
      values.append(float(9 * torch.sigmoid(linear(mid, prefix + "3"))))
    return round(statistics.mean(values) * 2) / 2

  return score


def report(name, pairs):
  errors = [abs(actual - expected) for actual, expected in pairs]
  print(name, "within 0.5", sum(e <= 0.5 for e in errors), "of", len(errors),
        "MAE", statistics.mean(errors), "max", max(errors))
  return max(errors) <= 0.5


if __name__ == "__main__":
  torch.set_num_threads(3)
  root = Path(sys.argv[1])
  predict = load_scorer(root)
  passed = True
  if len(sys.argv) > 2:
    examples = json.loads(Path(sys.argv[2]).read_text())
    passed = report("External Task 2", [
      (predict(r["prompt"], r["text"]), r["band"]) for r in examples if r["task"] == 2
    ])
  with (root / "data/test_final.csv").open(newline="") as f:
    exact = [r for r in csv.DictReader(f) if r["OverallBand"].replace(".", "").isdigit()]
  selection = random.Random(42).sample(exact, 64)
  passed &= report("Published test subset", [
    (predict(r["prompt"], r["essay"]), float(r["OverallBand"])) for r in selection
  ])
  sys.exit(0 if passed else 1)
