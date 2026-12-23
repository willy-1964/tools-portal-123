# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only
- No frameworks
- No build step

## Project Structure

Update this list as files are added.

- `index.html`: the portal, with a card for each tool; tools open and close inside this page
- `tools/`: tools that still have their own page (the wavelength calculator)
- `css/style.css`: styles shared by every page; theme colors are set at the top
- `js/theme.js`: light/dark theme button, shared by every page
- `js/portal.js`: opens and closes tools inside `index.html`
- `js/`: also holds one script per tool, named after the tool's page

## Feature Plan

### Phase 1: portal plus one tool

- [x] Portal in `index.html`: a card for each tool, light/dark theme, and a placeholder tool ("Tool 1 — coming soon") that opens and closes inside the page
- [x] First tool: wavelength calculator, on its own page for now
- [ ] Move the wavelength calculator into the portal, replacing the placeholder
- [ ] Choose a visual design; keep styling simple and neutral until then

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
