# Arrow Escape level tools

These make new boards for the game in `arrow-escape/`. Jekyll skips this folder, so it is not published on the site.

`node bake.js 7` builds chapter 8 (chapters count from 0) and writes `ch7.json`. Every board is completely filled and can always be cleared.

The levels already in `arrow-escape/levels.js` are what players' saved progress refers to. Add new levels to the end of that file. Do not change or reorder the ones that are there.
