# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only
- No frameworks
- No build step

## Project Structure

Update this list as files are added.

- `index.html`: the portal, with a card for each tool; tools open and close inside this page, and the wavelength calculator opens first
- `css/style.css`: styles shared by every page; theme colors are set at the top
- `fonts/`: the site's two fonts and their licenses, stored here so no outside service is needed
- `js/theme.js`: light/dark theme button, shared by every page
- `js/portal.js`: opens and closes tools inside `index.html`
- `js/wavelength-calculator.js`: the wavelength calculator; each tool gets its own script, named after its section in `index.html`

## Feature Plan

### Phase 1: portal plus one tool

- [x] Portal in `index.html`: a card for each tool, light/dark theme, and navigation that opens and closes tools inside the page
- [x] First tool: wavelength calculator, opened inside the portal in place of the placeholder
- [x] Visual design: "Big wave", with yellow and violet blocks, Fredoka for headings and Nunito for reading text

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
