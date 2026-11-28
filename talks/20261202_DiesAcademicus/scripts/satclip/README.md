# SatCLIP globe and similarity demo

Made 28 Nov 2026 from `microsoft/SatCLIP-ViT16-L40` (https://huggingface.co/microsoft/SatCLIP-ViT16-L40,
code: https://github.com/microsoft/satclip). Not part of the build.

1. `embed.py` – location-encoder embeddings for every land cell of a 0.25° grid (land mask: `global-land-mask`).
2. `pca.py` – cos(lat)-weighted PCA → RGB (first three components) and an uncentred SVD for compressing the embeddings.
3. `globe.py <out.webp>` – renders the slowly rotating PCA globe (180 frames, 2° per frame, west → east).
4. `demo_data.py` – data for `components/SatclipSimilarity.vue`: 0.5° land grid, embeddings projected to 48 SVD
   dimensions (int8; mean cosine error ≈ 0.002), PCA colours and a 0.125° bit-packed land mask.

`load_enc.py` loads only the location encoder (expects the SatCLIP repo's `location_encoder.py` and
`positional_encoding/` in a package `satclip_le`; paths are set at the top of each script).
Requirements: torch, numpy, pillow, einops, sympy, global-land-mask.
