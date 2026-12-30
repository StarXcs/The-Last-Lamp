# The Last Lamp

A pixel art survival game in the spirit of The Oregon Trail, set in a bunker after a nuclear war. Pick five of twenty people, keep them alive, and live with your decisions.

![The bunker on day 16](screenshots/03-bunker-doing-well.png)

## Play

Open `index.html` in a modern browser. There is nothing to install.

The game saves by itself in that browser. Clearing the browser's site data deletes your save and unlocks.

## Features

- **20 characters** with friendships, feuds, strengths, weaknesses and a two-part story each
- **140 events** where your choices have lasting effects
- **8 supply run locations**, each with its own rules: sleeping dogs, locked cabinets, patrols, floods, searchlights
- **Magpie**, a rival who comes back and remembers how you treated her
- **5 destinations** on an animated trail map
- **Art and music that change** from warm to cold as things get worse
- **Unlocks**: three new ways to start and a hidden 21st character

## Controls

| Where | Keys |
|---|---|
| Bunker | Click a room or button. Scroll to zoom, drag to look around, `0` to reset the view |
| Decisions | Click, or press the number of the choice |
| Supply runs | Arrows or `A` `D` move, `Space` jumps, `Up` `Down` climb, hold `Down` to sneak, `E` searches, `F` shoots |
| Phone | Buttons appear on screen |

## Screenshots

| | |
|---|---|
| ![Title](screenshots/01-title.png) | ![Choose your five](screenshots/02-choose-your-five.png) |
| ![Winter](screenshots/04-bunker-in-winter.png) | ![Relationships](screenshots/05-who-gets-on.png) |
| ![Magpie](screenshots/06-magpie.png) | ![Character story](screenshots/07-character-story.png) |
| ![Supermarket](screenshots/08-run-supermarket.png) | ![Pharmacy](screenshots/09-run-pharmacy.png) |
| ![Police station](screenshots/10-run-police-station.png) | ![Pump station](screenshots/11-run-pump-station.png) |
| ![Army depot](screenshots/12-run-army-depot.png) | ![Trail map](screenshots/13-trail-map.png) |

There are two more in `screenshots/`: the showdown and the phone layout.

## Code

Plain HTML, CSS and JavaScript with no libraries. All art, sound and music is drawn or generated in code.

| File in `src/` | What it does |
|---|---|
| `head.html` | Page layout and styles |
| `core.js` | Rules: days, supplies, health, trust, journeys, scoring |
| `cast.js` | The characters and their relationships |
| `events.js`, `events2.js` | Events and decisions |
| `events3.js` | Magpie and the character stories |
| `levels.js`, `run.js` | Supply run layouts and gameplay |
| `ui.js` | Screens, menus, camera, saving, unlocks |
| `music.js` | The soundtrack |
| `art_*.js` | Drawing code for people, bunker, roads and buildings |

### Make a change

1. Edit a file in `src/`.
2. Run `python build.py`.
3. Refresh `index.html`.

The fonts (Pixelify Sans and Barlow) load from Google Fonts. Offline, the game still works with your system's fonts.
