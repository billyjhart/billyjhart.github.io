# Arrow Escape level tools

These make new boards for the game in `arrow-escape/`. Jekyll skips this folder, so it is not published on the site.

`node bake.js 7` builds chapter 8 (chapters count from 0) and writes `ch7.json`. Every board is completely filled and can always be cleared.

`node pictures.js levels.json 7` makes the picture boards (trees, rockets, butterflies) and wiggly boards for chapter 8, sized like the boards in `levels.json` they replace. The shapes are listed at the top of `twist.js`.

The levels already in `arrow-escape/levels.js` are what players' saved progress refers to. Add new levels to the end of that file. Do not reorder the ones that are there. If one has to be redrawn, raise its `v` number: players keep their cleared mark and only a half-played board starts over.
