# Miles for Avid Apparel

Independent application for the Business Development Representative role at Avid Apparel.

Derived directly from approved template commit `958b4e8` of `milesmattina/miles-for-ritual`, in a separate repository. The eight-card deck, case studies, optimized portfolio assets, links, and resume viewer remain intact. Company and object references are tailored to Avid. The replacement resume PDF, rendered preview, and accessible text come from the user-provided December 2026 document, which contains no GPA.

## Development

- `npm ci`
- `npm run dev`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Design and interaction

Avid's official black-and-white identity, logo, Antonio headings, fine borders, and outlined type informed this adaptation. The original resume object is a garment sample pouch: its zipper opens, front folds down, and resume rises; closing reverses those mechanical steps. Touch and native keyboard activation work, transitions lock repeated activation, and reduced-motion preferences shorten the sequence. All original viewer functions remain available.

Portfolio stills and posters load eagerly; videos download on visibility and play muted, inline, looping, with controls and picture-in-picture disabled. The removed website-build timelapse remains absent.

No existing website or backend is connected or modified. The preserved migration is inert; the website requires no database or secrets.
