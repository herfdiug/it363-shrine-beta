# Muak Lek Shrine Guide — skeleton (CP1)

A bilingual (Thai / English) front-end skeleton for the IT363 final project
*Our Place, Our Heritage*: a small guide to the Chinese shrine culture of
Muak Lek, Saraburi.

Team: Raymond Shalom Kanast (202500222) · Mehir Denson (202500205) · Andreas Hartanto Simbolon (202500238).

CP1 lead: Raymond (skeleton, bilingual switch, hand-in) · repository and accessibility: Andreas · content research and review: Mehir.

> **Note on the repository name.** The class workflow generates the name from
> the GitHub account that accepted the assignment, so it reads
> `it363-project-andreas-way-brand`. It is generated, not chosen: the team is
> the three students above.

## What is in this repository

| File | Purpose |
|---|---|
| `index.html` | Home view: purpose, three service promises, links to the two other views |
| `heritage.html` | Heritage collection: five documented features |
| `visit.html` | Visitor guide: preparation, respectful behaviour, nearby layout |
| `lang.js` | Thai / English switch, remembered across pages in `localStorage` |
| `ISSUES.md` | Task list with an owner and a due date for each task |
| `README.md` | This file |

Tailwind is loaded from the CDN for the skeleton stage so the page opens with
no build step. The stack will move to a compiled Tailwind build in CP4.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Constraints the skeleton already respects

- **360 px phones:** single column below `sm`, no fixed widths, no horizontal scroll.
- **Slow connections:** no web fonts, no image payload in the skeleton, one CSS request.
- **Accessibility:** semantic landmarks (`header`, `nav`, `main`, `footer`, `section`),
  one `h1` per page, skip link, visible focus styles, `aria-current` on the active nav item.
- **Bilingual:** every user-facing string exists in Thai and English; the toggle is keyboard operable.

## Next steps

See `ISSUES.md`. The next three deliverables are the real photos, the three
JavaScript interactions, and the accessibility audit (CP2).
