# Visual Style — Moonlit Pixel Diorama (OWNER DECISION 2026-11-02)

The owner has decided: **all in-game visuals are pixel art.** This file supersedes any earlier visual direction (including the painterly storybook look) for everything rendered in-game. If another steering file conflicts on visuals, this one wins.

## Style name & keywords
**Moonlit Pixel Diorama · 月夜像素绘本**
- Medium: pixel art / limited palette / crisp pixels / NO anti-aliasing / dithering for gradients
- Color: indigo night base; warm amber ONLY on light-source objects
- Shapes: chunky silhouettes / pixel-cluster shading (stepped color blocks, never smooth gradients) / 1px highlight edges
- Light: baked glow, light spill drawn as color patches on nearby surfaces, big moon with dithered halo
- Scene: isometric diorama / floating island / three depth layers
- Mood: cute-spooky, storybook, cozy-eerie — never horror, never photoreal, never clay 3D

## Rendering rules (hard)
1. The game stage renders on a low-resolution canvas, **480×270 internal pixels**, scaled up with `image-rendering: pixelated`. Everything on stage — house, characters, props, ground, sky — shares this ONE pixel grid. Mixed pixel densities are forbidden.
2. No smooth vector shapes, no CSS gradients on stage, no blur/glow filters. Glow = concentric stepped color rings (dithered halo).
3. Sprites are drawn as pixel blocks on the same grid. Characters and props keep a 1px darker outline.
4. UI text uses a pixel/bitmap feel (blocky monospace treatment is acceptable); no smooth display fonts on the stage itself.

## Locked palette (from the approved style proof)
- Ink/sky: #0d1229, #11162f, #171e3b, #20294b, #293354
- Moon: #becabf, light #dce4d2, shade #8c99ad, crater #6e7b96; halo #2e3d60 / #263653
- Ground: #171d36, #1d2643, #263250, #303d5d; island side #242c47 / #303954, edge #65718c
- Walls: #47445f, lite #56516d, shade #353951; roof: #282f50 → #535e80 stepped; wood #3a3b57, door #292e4d
- Vine: #304750, #42605d, #63796c; stone (tombstones): #4e5974, #687590, #8a96a6
- Ghost: body #c5ead5, highlight #e6f3df, shade #84b7a5, outline #25334a, eyes #171d35
- Duck: #bfcead, shade #80958d (muted moonlit yellow — do not use saturated yellow)
- Pumpkin: #793e43, #a84e39, #c56845 (lobes dark→light)
- Amber (light sources ONLY): #a66e45, #d69a54, #f0c775, #ffe0a0; warm spill #5b4b5c

Warm colors (amber/pumpkin lit faces) may appear ONLY on: lit windows, jack-o'-lantern faces, the street lamp, and their spill patches. Everything else stays in the indigo/moonlit families.

## Element specs
- **Ghost (player)**: mint sheet form, rounded top, wavy hem, two simple black oval eyes, optional tiny blush; readable at thumbnail size; gentle bob animation in whole pixels.
- **Duck**: tiny companion at the ghost's side, muted moonlit yellow, bobs offset from the ghost.
- **House**: crooked silhouette, uneven roof pitch with stepped tile rows, cross-frame windows (amber when lit), porch, chimney — **the chimney smoke curls into a tiny ghost shape**.
- **Pumpkins**: at least 3, vertical lobe columns with dark seams and a 1px moonlit edge, carved glowing faces, each face different.
- **Tombstones**: stone palette, tilted, stepped crack lines; skeleton: small, stone-white, simple bone segments.
- **Ground/sky**: stippled pixel clusters (never flat fill), stars = single pixels + plus-shaped sparkles, bare twisted tree, picket fence, stone path.

## Reference implementation
`prototype-reference/house-3d-v3-pixel.html` in this repo is the owner-approved style proof (built from this exact palette and grid). Match its look. Pixel reference images are kept with the project kit (Moonlit Pixel Diorama reference set, 6 images).
