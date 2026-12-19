# Abeto (`https://abeto.app/`) — Inspection Brief

## Route Map
- `/` -> `src/app/page.tsx` (3D interactive ceramic tree, hero overlay, Make your tree drawer, Open your tree dialog, Help FAQ dialog, EN/ES/PT language switcher, Web Audio chime)
- `/codigo` -> `src/app/codigo/page.tsx` (Access code recovery page with localStorage lookup, recovery steps, and code anatomy)
- `/a/[code]` -> `src/app/a/[code]/page.tsx` (Tree view with share link, secret access code card, leave-a-gift dialog, and clickable gift boxes)

## Typography & Fonts
- `--font-display`: `Zodiak` Variable (`public/sites/abeto/fonts/Zodiak_Variable.woff2` & `Zodiak_VariableItalic.woff2`)
- `--font-text`: `Switzer` Variable (`public/sites/abeto/fonts/Switzer_Variable.woff2`)

## Color Tokens
- `--yeso`: `#dedfda`, `--yeso-claro`: `#ecede9`, `--yeso-hondo`: `#cdcfc8`
- `--tinta`: `#17201b`, `--tinta-2`: `#4b534d`, `--tinta-3`: `#5f6761`
- `--pino`: `#1f3a2e`, `--pino-hondo`: `#142a20`, `--laton`: `#a2824d`, `--lacre`: `#9e3326`

## Interactive 3D Stage
- `src/components/sites/abeto/TreeStage.tsx` (Three.js WebGL `<canvas>`): glossy ceramic 5-tier tree, speckled terrazzo plinth, gift boxes, 15 glazes, 5 toppers, 3 light modes, 4 bauble styles, drag-to-orbit, and responsive camera framing.
