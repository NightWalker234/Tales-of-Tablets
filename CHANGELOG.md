# Johnny Builds to Mars — change log

## 2026-12-10 · First build

- Created a static HTML, CSS, and JavaScript storybook for GitHub Pages.
- Added a cover with an animated rocket, planet, stars, and a clear “Start the story” action.
- Wrote an 8-page story arc that moves from spotting Mars to building, launching, landing, and forgetting snacks.
- Added a play action to every page: tap stars and moon, collect supplies, drag tools, hold to launch, draw a flight path, discover a space pebble, and drag a cookie.
- Added visual feedback to each action with motion, color shifts, animated objects, toast messages, and small generated sound effects.
- Added explicit previous/next controls, progress indicators, page dots, keyboard arrows, reduced-motion support, and readable labels for young readers and adults.
- Added a “Hear this page” control using the browser’s built-in speech synthesis when available.
- Added a help panel that explains tap, drag, hold, and draw through icons, plus a plain-language explanation of the IKEA effect.
- Fixed delayed moon feedback so it cleans up safely even when the reader changes pages immediately.

## 2026-12-17 · Library and art direction refresh

- Replaced the neon space interface with a flat ink-and-paper storybook style: warm paper, outlined shapes, limited colors, book-card shadows, and hand-drawn cover details.
- Reworked the home screen into a Parker & Pine library with one playable book and two reserved “coming soon” spaces for future books.
- Added a Library button inside the reader and connected the Parker & Pine mark to the library.
- Made browser speech narration start automatically when the book opens and restart automatically on every page change.
- Kept the sound control as a mute/unmute button for narration and interaction sounds.
- Removed the manual “Hear this page” dependency and replaced it with a visible narration status.

## 2026-12-17 · Menu spacing and interface polish

- Removed emoji artwork from the controls, story prompts, supplies, tools, Mars scene, snack scene, and finale.
- Replaced those symbols with CSS drawn icons and simple outlined illustrations so the book feels consistent with the ink-and-paper art direction.
- Removed the tablet-width grid row span that stretched the first library book into a tall blank column.
- Replaced page-one white specks with three full illustrated clouds that can be tapped to puff or dragged across the sky.
- Added cloud movement feedback and a moon-triggered cloud drift moment to give the opening page more to explore.

## 2026-12-17 · Scene depth and interaction fixes

- Expanded page two into a full room scene with a bed, window, shelf, desk, drawers, lamp, and five hidden labeled supplies: GAS, TOOLS, BLANKET, BOX, and SPOON.
- Added automatic cloud cruising on page one and stopped hover from changing cloud position; dragging now uses a stable pointer offset and stays inside the scene.
- Added a forest and river beneath the opening sky and changed Mars to a darker red planet.
- Reworked page three into labeled GAS, TOOLS, and WINGS parts with a visible “DROP PARTS HERE” zone and reliable drag reset behavior.
- Changed the top-right sound control into a labeled Sound on / Sound off pill.

## 2026-12-17 · Final top-bar and landscape polish

- Simplified the top-right audio control to plain “Sound on” / “Sound off” text with no icon or dark box.
- Added a dedicated Menu button beside Sound and Guide so the library is always reachable.
- Reworked the opening river into a curved, layered shape behind the tree line so it no longer covers the trees.
- Lightened Mars with a warm orange-to-red blend.
- Paused cloud cruising while hovering so hover no longer nudges or relocates a cloud.

## 2026-12-17 · Cloud and river interaction fix

- Made the first-page clouds decorative and non-interactive so they cannot be dragged, moved into corners, or altered by hovering.
- Kept cloud motion automatic and updated the page prompt to explain the passive animation.
- Repositioned the trees onto the banks and rebuilt the river as a wide, winding left-to-right ribbon with a lighter inner current.

## Kid test notes

- The first interaction is always visible in a large “Play this page” strip below the story.
- Buttons use icons and short phrases so a child can recognize the action before reading.
- Every action gives a response immediately, so poking the page feels worth trying.
- If a child gets lost, the top-left Parker & Pine mark returns to the cover and the page dots jump to any page.

## 2026-12-17 · Workshop clarity pass

- Removed the brown dog-like box from the garage scene.
- Added a visible fuel tank that fills when GAS is dropped onto the rocket, then hides the gas canister.
- Kept the rocket wingless at first; dropping WINGS now reveals and locks both fins onto the rocket.
- Matched Sound, Menu, and Guide into a clean, parallel button group in the top-right controls.

## 2026-12-17 · Launch and Mars scene polish

- Parts now disappear completely after being placed on the workshop rocket instead of leaving draggable ghosts.
- Enlarged the launch rocket, added a press-and-hold shake, and kept it in place until the flight path is drawn on page five.
- Removed the stray upper-left Mars rock, anchored the flag to the ground, and replaced footprint marks with a simple Johnny character.
- Made the snack drag use pointer offsets and scene bounds, moved the story card lower, and added a star plus MARS CREW badge to the finale.

## 2026-12-17 · Frame clipping correction

- Removed the workshop drop-zone line that visually cut through the rocket.
- Reduced and centered the workshop rocket and fins so the complete ship stays inside the illustration frame.
- Constrained the winding first-page river to the landscape frame so it cannot spill off the page.

## 2026-12-17 · Final opacity and positioning fix

- Made the workshop rocket fully opaque and raised its stacking layer so the garage door cannot show through it as a black dividing line.
- Explicitly positioned the first-page SVG river inside the scene bounds with block rendering and fixed left/right insets.

## 2026-12-17 · Workshop layout correction

- Moved the rocket completely above the garage/workbench seam onto the uninterrupted gray door area.
- Repositioned GAS, WINGS, and TOOLS into separate corners so the parts are visibly scattered instead of clustered.

## 2026-12-17 · Garage frame height

- Extended the gray garage door upward while preserving a one-inch gap from the top of the workshop frame.

## 2026-12-17 · Rocket scale and assembly visibility

- Enlarged the workshop rocket and its window, fuel tank, and fins.
- Made the unfinished rocket semi-transparent so the assembly state is visible; it becomes solid after a part is placed.

## 2026-12-17 · IKEA-effect rocket blueprint

- Added a child-friendly rocket drawing canvas to the garage page.
- Saved the reader’s drawing in localStorage so it survives revisits.
- Reused the saved design on the garage rocket, launch rocket, flight rocket, and Mars landing scene.

## 2026-12-17 · Interface copy and typography cleanup

- Removed client/project background language from the visible library interface while retaining the permitted author credit on the book cover.
- Replaced the brand-style pitch copy with direct story-shelf language and flowing interaction sentences.
- Added Fraunces for headings and DM Sans for readable body text, with local fallbacks for offline use.
