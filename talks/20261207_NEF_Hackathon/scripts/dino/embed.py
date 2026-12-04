# /// script
# requires-python = ">=3.10"
# dependencies = ["torch", "transformers", "pillow", "numpy"]
# ///
"""DINOv2 patch embeddings of an image in figures/dino/ for components/DinoSimilarity.vue.

Run from the talk folder:
  uv run scripts/dino/embed.py rocks 96 72      # figures/dino/rocks.png (GeoGuessr video frame)
  uv run scripts/dino/embed.py bonn-s2 64 64    # figures/dino/bonn-s2.png (Sentinel-2, Bonn-Poppelsdorf, 19 Jun 2025)
Writes figures/dino/<name>.webp (display image), <name>-dino.bin and <name>-dino.json.

bin layout: int8 embeddings (N x K, row-major, N = gw*gh patches in reading order) followed by
uint8 PCA colours (N x 3). Embeddings are the patch tokens of facebook/dinov2-with-registers-base,
centred and L2-normalised, projected onto their first K principal components and quantised to int8.
"""
import json
import sys
from pathlib import Path

import numpy as np
import torch
from PIL import Image
from transformers import AutoModel

MODEL = "facebook/dinov2-with-registers-base"
NAME = sys.argv[1] if len(sys.argv) > 1 else "rocks"
GW, GH = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (96, 72)  # patch grid
P = 14  # patch size -> input of GW*14 x GH*14 pixels
K = 64

root = Path(__file__).resolve().parents[2]
fig = root / "figures" / "dino"
img = Image.open(fig / f"{NAME}.png").convert("RGB")
img.save(fig / f"{NAME}.webp", quality=88)

x = img.resize((GW * P, GH * P), Image.BICUBIC)
x = torch.from_numpy(np.asarray(x, dtype=np.float32) / 255.0).permute(2, 0, 1)
mean = torch.tensor([0.485, 0.456, 0.406])[:, None, None]
std = torch.tensor([0.229, 0.224, 0.225])[:, None, None]
x = ((x - mean) / std)[None]

model = AutoModel.from_pretrained(MODEL).eval()
with torch.no_grad():
    h = model(pixel_values=x).last_hidden_state[0]  # 1 cls + 4 registers + N patches
skip = 1 + getattr(model.config, "num_register_tokens", 0)
f = h[skip:].numpy().astype(np.float64)
assert f.shape[0] == GW * GH, f.shape

f -= f.mean(0)
f /= np.linalg.norm(f, axis=1, keepdims=True)
U, S, Vt = np.linalg.svd(f, full_matrices=False)
z = f @ Vt[:K].T  # N x K principal-component scores

# PCA colours: first three components, robust min-max per channel
rgb = z[:, :3].copy()
for c in range(3):
    lo, hi = np.percentile(rgb[:, c], [1, 99])
    rgb[:, c] = np.clip((rgb[:, c] - lo) / (hi - lo), 0, 1)
rgb = (rgb * 255).round().astype(np.uint8)

scale = 127 / np.abs(z).max()
q = np.clip(np.round(z * scale), -127, 127).astype(np.int8)

zn = z / np.linalg.norm(z, axis=1, keepdims=True)
qn = q.astype(np.float64); qn /= np.linalg.norm(qn, axis=1, keepdims=True)
fn = f  # already unit length
idx = np.random.default_rng(0).choice(len(f), 400, replace=False)
err = np.abs((qn[idx] @ qn.T) - (fn[idx] @ fn.T)).mean()
print(f"explained variance (K={K}): {(S[:K]**2).sum() / (S**2).sum():.3f}; mean |cos error| after int8: {err:.4f}")

(fig / f"{NAME}-dino.bin").write_bytes(q.tobytes() + rgb.tobytes())
(fig / f"{NAME}-dino.json").write_text(json.dumps({"model": MODEL, "gw": GW, "gh": GH, "dims": K, "patch": P, "width": img.width, "height": img.height}))
print("wrote", fig / f"{NAME}-dino.bin", len(q.tobytes()) + len(rgb.tobytes()), "bytes")
