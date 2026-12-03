# AI Metadata Remover Free — Local C2PA, Prompt & EXIF Stripper

[![Live Web Tool](https://img.shields.io/badge/Online%20Tool-aimetadataremoverfree.com-0f766e?style=for-the-badge)](https://aimetadataremoverfree.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg?style=for-the-badge)](LICENSE)

**Live Browser Tool (No Install · No Signup · 100% Free Unlimited Batch ZIP):**
- **[AI Metadata Remover Free](https://aimetadataremoverfree.com/)** — Strip AI prompts, C2PA, EXIF & GPS locally
- **[EXIF Remover](https://aimetadataremoverfree.com/exif-remover)** — Lossless EXIF & GPS remover for photos (preserves ICC profiles)
- **[Remove Metadata from PDF](https://aimetadataremoverfree.com/remove-metadata-from-pdf)** — Strip PDF Info Dictionary, Author, XMP streams & Document IDs locally
- **[Remove C2PA Metadata](https://aimetadataremoverfree.com/remove-c2pa-metadata)** — Strip C2PA Content Credentials & JUMBF manifests
- **[Remove Stable Diffusion Metadata](https://aimetadataremoverfree.com/remove-stable-diffusion-metadata)** — Erase AUTOMATIC1111 prompts & ComfyUI workflows
- **[How It Works](https://aimetadataremoverfree.com/about)** — Client-side binary parser architecture

---

## Why This Exists

Modern AI image generators (Midjourney, Stable Diffusion / AUTOMATIC1111, ComfyUI, ChatGPT / DALL-E, Adobe Firefly) embed generation prompts, workflows, IPTC `"Made with AI"` flags, and **C2PA Content Credentials** directly inside PNG, JPEG, and WebP containers. Most online cleaners enforce a **3-image daily limit**, lock batch ZIP downloads behind subscriptions, or upload private assets to cloud servers.

**AI Metadata Remover Free** runs a pure client-side binary parser and dual-mode cleaning engine directly inside your browser sandbox (**0 KB uploaded**, works offline on desktop, iPhone Safari, and Android Chrome).

---

## What It Detects & Strips (Before & After Metadata X-Ray)

| Metadata Category | Specific Containers / Fields | Mode A (Deep Clean + Anti-pHash) | Mode B (Lossless Byte Strip) | Mode B + AI-Only Strip |
| :--- | :--- | :---: | :---: | :---: |
| **Stable Diffusion & ComfyUI** | PNG `tEXt` / `iTXt` / `zTXt` (`parameters`, `prompt`, `workflow`, `Negative prompt`, `Seed`) | Stripped | Stripped | Stripped |
| **C2PA Content Credentials** | JPEG `APP11` (JUMBF), PNG `caBX`, WebP `C2PA` / `JUMB`, XMP `c2pa` | Stripped | Stripped | Stripped |
| **IPTC / XMP AI Flags** | `iptcExt:DigitalSourceType` (`trainedAlgorithmicMedia`), `xmp:CreatorTool` | Stripped | Stripped | Stripped |
| **Camera EXIF & GPS** | GPS Lat/Lon, Camera Make/Model, Lens, Timestamps, Serial Numbers | Stripped | Stripped | **Preserved** (Camera EXIF) |
| **Color Profiles & Pixels** | JPEG `APP2` ICC Profile, PNG `iCCP` / `sRGB` / `gAMA` / `cHRM`, Original Pixels | Re-encoded + Optional ±1/255 pHash Reset | **100% Bit-Exact Preserved** | **100% Bit-Exact Preserved** |

---

## Verify Zero-Upload Privacy Offline (For Unreleased Product Images)

If you are cleaning confidential client work or unreleased e-commerce product shots, you can verify offline execution in 10 seconds:

1. Open https://aimetadataremoverfree.com/
2. Click **Try Sample AI Image (With Prompt & C2PA)** or keep the page open.
3. Turn off Wi-Fi / enable Airplane Mode.
4. Drag and drop your real PNG, JPG/JPEG, or WebP images, inspect the **Before & After Metadata X-Ray** (`0 Bytes Metadata · 100% Clean`), and download individual files or a batch ZIP completely offline.

You can also cross-verify any cleaned file locally with ExifTool:

```bash
exiftool -a -G1 -s cleaned-image.png
```

*(Basic image geometry such as width, height, and color type remains visible because it is required to render the image.)*

---

## Minimal Open-Source CLI Example (PNG Lossless Strip)

For developers who want to inspect how lossless PNG chunk stripping works in pure JavaScript without any external dependencies, see [`examples/strip-png-metadata.mjs`](examples/strip-png-metadata.mjs):

```bash
node examples/strip-png-metadata.mjs input.png output-clean.png
```

Need a visual **Before & After Metadata X-Ray**, **JPEG/WebP lossless stripping**, **AI-Only Strip**, **Anti-Fingerprinting (pHash reset)**, or **50+ image batch ZIP** without installing Node.js or ExifTool? Use the free web app directly at **https://aimetadataremoverfree.com/**.

---

## Honest Technical Limitations

- **File / Container Metadata (100% Removed):** EXIF, XMP, IPTC, GPS, JPEG `APP1`/`APP11`/`APP13`/`COM`, PNG `tEXt`/`iTXt`/`zTXt`/`eXIf`/`caBX`, and WebP `EXIF`/`XMP `/`C2PA`/`JUMB` containers are completely removed.
- **Pixel-Domain Watermarks (Not Guaranteed):** Invisible frequency-domain watermarks such as **Google SynthID** are embedded mathematically inside pixel values rather than file headers; no metadata stripper can guarantee their complete removal.

---

## License

MIT License — see [LICENSE](LICENSE).
