# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Nexus Portfolio is a single-file static landing page for a Brazilian digital marketing/web design service. The entire project lives in one file: `GMNESITENEXUS.html`.

## Development

No build system or package manager. Open `GMNESITENEXUS.html` directly in a browser to preview. There are no commands to run.

## Architecture

Single HTML file with all CSS embedded in a `<style>` block. No JavaScript frameworks, no external scripts, no dependencies beyond Google Fonts.

**Page sections (top to bottom):**
- Fixed navigation with logo and WhatsApp CTA
- Hero with glow animations
- Stats strip (4-column grid)
- Services section with two pricing cards
- "Why Nexus" value props grid
- Final CTA section
- Footer

## Design System

CSS custom properties defined in `:root`:

| Variable | Value | Use |
|---|---|---|
| `--preto` | `#0d0d0d` | Background |
| `--branco` | `#f5f2ed` | Primary text |
| `--accent` | `#c8f542` | Lime green highlight |
| `--accent2` | `#42f5c5` | Teal accent |
| `--cinza` / `--cinza2` | dark grays | Card backgrounds |
| `--texto-muted` | `#888` | Secondary text |

**Typography (Google Fonts):**
- `Syne` — UI/navigation
- `Bebas Neue` — Numbers and large display headings
- `Cormorant Garamond` — Section headlines
- `Figtree` — Body text

**Responsive breakpoint:** 768px (single column below, grid above).

## Key Details

- **Language:** Portuguese (Brazilian)
- **Contact:** WhatsApp `+55 37 99779-6420` — all CTAs link to `https://wa.me/5537997796420`
- **Pricing:** Google Meu Negócio card at R$350; custom website card at R$500 (marked 50% off R$1000)
- **Hash routing:** `#servicos` anchors to the services section
- **Background texture:** Inline SVG noise pattern via `background-image: url("data:image/svg+xml,...")`
