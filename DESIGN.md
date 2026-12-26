---
name: الخميس الونيس (cut paper)
colors:
  ground: "#fbfdfe"
  ink: "#0c465c"
  accent: "#ff8147"
  team-one: "#0c465c"
  team-two: "#79bfc1"
typography:
  all:
    fontFamily: "IBM Plex Sans Arabic"
    fontWeight: "600-700"
---

## TeamMixer

TeamMixer is the Thursday-night app of ديوانية الجيران for the game قرعة لعبة سين جيم. Friends sit in five ranked groups; a wheel picks names one by one, and the app builds two balanced teams, then draws six quiz categories.

## Visual System

The look grew out of the first `الخميس الونيس` artwork: petrol ink (`#0c465c`) on a near-white ground (`#fbfdfe`), one coral accent (`#ff8147`), and shapes that look cut from paper by hand with a white edge and a soft offset shadow. Coral is reserved for the main action, the pointer, the pegs and the level strokes (petrol strokes on the two lightest group panels and on Team 2). Team 1 is petrol, Team 2 is the teal of the artwork (`#79bfc1`) with petrol text. No other interface colours, and no gold. No glass, no glow, no gradients as decoration.

The logo has two approved versions, both custom lettering in vectors (`logo.js`), petrol over deeper teal (`#4fa3a7`) with six coral dots, one for each quiz category. "Ribbon" writes itself as one line: the bowl of the first word sweeps back and becomes the alef of the second. "Wheel" is a round emblem that spins like the name wheel and comes to rest upright. One of them is picked at random each time Setup opens (never the same one three times in a row), plays its opening once, then moves quietly about every seven seconds. With reduced motion it stands still. Do not redraw the letters or put a box behind them.

The five group animals are the heroes of the page. They are die-cut from the existing group pictures (`assets/beasts/*.webp`): full bodies for Setup, the wheel and Results, head stickers beside names. The three burning animals (dragon, lion, wolf) have live fire (WebGL, with the still picture as fallback).

Group rank is shown by strokes (one to five) and by the depth of the panel colour, never by text such as "level 5".

The interface is fully Arabic and right-to-left (`<html lang="ar" dir="rtl">`) with Western digits. Arabic text keeps connected letterforms, with no letter spacing.

## Screens

Setup (الإعداد): the moving `الخميس الونيس` logo, then the five groups. On phones they stack; on wide screens they stand as a five-step podium. Each name is a paper tag with its animal; the last tag adds a name. The start button says `نبدأ القرعة`, or `نكمل القرعة` when a draw is already under way.

Draw (القرعة): the animal of the current group stands behind the wheel. While the wheel spins the pointer is knocked by every peg, and each tick is heard at that moment. When it lands, the animal ducks and jumps out in front with the name, then name and animal fly to the next slot of the team list. The slot marked `الاختيار الجاي` always shows the team the rules will really use. While a player's own voice clip plays, a line under the name moves with the voice.

Player names and pictures use one permanent tangential orientation on the wheel. They rotate as part of it and are never corrected after landing, so the winner arrives horizontal beneath the pointer.

Results (النتائج): the two line-ups with their animals on a shelf, the balance as a two-colour bar, and `نسحب الفئات`, `إعادة القرعة`, `من جديد`. There is no share feature.

When nothing has been drawn yet, Results shows the sleeping penguin and keeps `من جديد`.

Categories (الفئات): a text-only wheel with six portrait places in a 3-by-2 grid above it (beside it on wide screens). A chosen card comes out of the wheel large, then goes to its place. Whole artwork is always shown (`object-fit: contain`).

Resetting actions (`إعادة القرعة`, `من جديد`, `تصفير الفئات`, adding or removing a name during a draw) act at once and offer `تراجع` for a few seconds.

## Layout Rules

- Phone first. The Draw and Categories screens fit one screen without scrolling, with the live team lists always visible.
- The fixed bottom bar never covers content.
- All targets are at least 44px; focus is visible; `prefers-reduced-motion` keeps the draw but removes flights, fire and paper pieces.

## Workflow Rules (unchanged)

Within each group, selected names alternate between Team 1 and Team 2. If a group has an odd count, the next team in the sequence receives the first two selections from the next group, and the balance guard never lets the teams differ by 2 or more.

In one Categories session, only two of دول و عواصم, جغرافيا and سياحة وسفر may be selected, and only one of ولا كلمة and ولا كلمة فن أجنبي.

Sound has no user-facing control. `ADMIN_SOUND_SETTINGS` in `app.js` is the only enable/mapping registry; audio files and per-player assignments are unchanged.
