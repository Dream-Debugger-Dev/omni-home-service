# Omni Home Service — Asset Manifest

All paths below are relative to the repository root and currently live in `public/assets/branding/`.

## Brand identity assets

| File | Intended use |
|---|---|
| `omni-primary-logo-transparent-4x.png` | Main logo lockup |
| `omni-horizontal-logo-transparent.png` | Header / horizontal logo |
| `omni-brand-mark-transparent-4k.png` | Original-color standalone brand mark |
| `omni-brand-mark-red-transparent-4k.png` | Red standalone brand mark |
| `omni-full-logo-black-transparent.png` | Dark logo variant for light surfaces |
| `omni-full-logo-white-transparent.png` | White logo variant for dark surfaces |
| `omni-watermark-red-10pct-transparent.png` | Subtle decorative watermark; use sparingly |
| `omni-social-profile-logo-white-3072.png` | Social profile avatar artwork |
| `omni-whatsapp-business-profile-logo.png` | WhatsApp Business profile image |
| `omni-favicon-png-pack.zip` | Favicon PNG size pack |

## Marketing / print assets

| File | Intended use |
|---|---|
| `omni-social-media-cover-banner.png` | Social media cover |
| `omni-business-card-front.png` | Business card front |
| `omni-business-card-back.png` | Business card back |
| `omni-whatsapp-catalogue-cover.png` | WhatsApp catalogue cover |

## Service catalogue assets

These four files are currently stored in `public/assets/branding/`. Move them into `public/assets/services/` as part of the website integration, preserving filenames:

- `omni-catalogue-sofa-upholstery-cleaning.png`
- `omni-catalogue-kitchen-cleaning.png`
- `omni-catalogue-bathroom-cleaning.png`
- `omni-catalogue-window-cleaning.png`

## Asset usage rules

- Use the real supplied Omni logo assets; do not recreate the logo with text or CSS.
- Prefer the horizontal logo in the desktop header where it fits; use a suitable compact brand mark only where space requires it.
- Preserve aspect ratio with `object-contain`; never stretch or crop the logo.
- Do not use the white logo on a white background or the black logo on a dark background.
- Use the watermark at low visual prominence only; it must not reduce text contrast.
- Service catalogue graphics are illustrations, not photographic before/after evidence. Do not present them as real cleaning photos or customer results.
- The favicon ZIP is an archive. Inspect its contents and select the appropriate files; do not link to the ZIP from the website.
- All assets are static local files. Do not add paid APIs or remote image dependencies for these assets.
