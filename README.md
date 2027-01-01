# GameDrop footage library (for cloud runs — no Mac needed)

Copy into `remotion/public/` before rendering:
- `footage/*.mp4` → `public/` (1080p, no audio, 30 fps). `footage/INDEX.jpg` = 1 frame per second of every clip with timestamps; use it to pick trims (each clip can contain several shots).
- `sfx/*.wav` → `public/sfx/`
- `music/bed.mp3` → `public/bed.mp3` (CC0/own music bed)
- `Poppins-Bold.ttf` → `public/`

Sources: official WoW Forever launch overview (lo_*), WoW Forever Durotar 9:16 animation (dur_*), CoD DMZ Season 1 intel briefing (dmz_*), Warzone Season 1 trailer (wz_*), GTA VI Launch Trailer from Rockstar Games YouTube rz1B4B2yBZY (gta_*: road, polish, lowrider, iguana, sunset, duo_car, swamp, cops, bike, night, beach, couple).
To add footage: cut short 1080p segments, commit them here, regenerate INDEX.jpg.

Photos (`photos/`): AI-generated fictional babies (ElevenLabs, 17 Nov) for the « Deux attentes » GTA 6 meme — baby_ai_skeptical.png (used), baby_ai_sideeye.png. Copy to remotion/public/.

Letterbox-free crops (1920×960, 60 px bars removed — use these, the originals show black bars in 9:16): gta_road_c, gta_bike_c (20 Nov), gta_polish_c (24 Nov).

## Full official trailers (24 Nov) — use these, not the 2-second scraps
`trailers/`: GTA VI Trailer 1 (QdBZY2fkU-0, 90 s), Trailer 2 (VQRLujxTm3c, 167 s), Launch trailer (rz1B4B2yBZY, 90 s), all 1080p from Rockstar's YouTube, plus 1-frame-per-second INDEX sheets with timestamps. Copy to `remotion/public/` as gta6_t1.mp4 / gta6_t2.mp4 / gta6_launch.mp4 and use the `MemeFrame` template (shot shown whole, `from` in seconds).
Useful shots: t2 34.5–37.7 calm highway driving POV · t2 38.3–42.5 beach bench press · t1 64.0–64.9 Weazel News crash + 64.5–66 news mugshot · t1 66–66.9 dirt-bike wheelies · t1 13.0–14.6 aerial Vice City beach · t1 22–24 beach crowd · t1 25–26 girl on car roof at night · t1 51–53 man in green pickup · launch 57.7–59.2 guy lounging on couch · launch 46–47 red supercar · t2 1:44 police office · t2 2:20–2:23 jet ski / gunner.
Rule: pick the shot first, then write a joke the shot literally shows.

## WoW Forever full official videos (25 Nov)
`trailers/wowf_adventure.mp4` = « Your Adventure Begins » trailer (YouTube qMe5TUjpCso, 347 s) · `trailers/wowf_overview.mp4` = Official Game Overview trailer (ErZ0ERmwewY, 286 s). 1080p, 30 fps, no audio; INDEX sheets `*_INDEX_1..3.jpg` (1 fps, 120 s each). Copy to `remotion/public/`. Logo end cards: adventure ≥331 s, overview ≥260 s.
Useful shots (adventure): 169.4–172.7 big wooden ship at the harbour · 174.2–178.9 character on ship deck staring at the sea, light turns to dusk · 162.6–164 two friends on a cliff at sunset · 301–303.5 raid group fighting a big armored boss · 304–313 boss fight, group around boss · 147–152 quest-text windows with NPCs · 130–131 two undead side by side · 90–93 players running on a foggy beach · 214–216 crowd of players on a dock · 61–62 purple corpse with loot beam · 26–28 tauren running in a field at sunset · 54–55 orc camp by a fire.
Useful shots (overview): 185–188 players lying by a campfire (resting) · 6–7 group around a campfire · 13–14 ogres in a tavern · 201–202 caster vs giant bear in snow · 205–207 dwarf hunter shooting · 197–199 group fight in forest · 167–170 character on a ship deck · 244–246 dungeon portal · 247–248 dungeon corridor.

## 4 Dec
`trailers/gta6_t2_fire.mp4` = pre-cut of Trailer 2 117.95–118.8 s (car ploughing into burning police cars through the windshield), 0.5x slow-mo + last frame held 1.4 s (3.17 s total) — copy to remotion/public/. Used in FrameGtaVolant (with t1 60.5 s driver POV → driver profile, continuous to 62.5 s).

## 7 Dec
`trailers/gta6_t2_heli.mp4` = pre-cut of Trailer 2 147.3–148.2 s (wooden speedboat chased by a police helicopter that throws sparks), 0.5x + last frame held 1 s (2.8 s) — copy to remotion/public/. Used in FrameGtaJetski (setup t2 140.05 s couple on a green jet ski, cut 140.03–141.83). Other t2 cuts: 138.13 / 139.1 / 140.03 / 141.83 / 143.73 (biker + low seaplane 141.83–143.73).

## 8 Dec
WoW adventure extra shots: 130.30–131.97 two undead side by side in a town square (used 0.5x as setup in FrameWowACote) · 227.3–233.2 parchment world map, red dotted route drawn across both continents (punch in FrameWowACote, from 230.3) · 61–62 dead purple mob with golden loot beam (unused).

## 9 Dec
WoW overview extra shots: 203.28–204.95 one armored character vs ONE small blue raptor in a jungle (setup in FrameWowPull, 0.5x) · 118.05–121 group of ogres walking out of their camp toward the camera (punch in FrameWowPull, 0.8x) · 115–117.9 orc camp with banners (wide, before the ogres).

## 10 Dec
`trailers/gta6_launch_chase.mp4` = pre-cut of Launch trailer 46.88–47.94 s (green supercar speeds past, white Vice City police car drifts after it, 3 quick angles), 0.5x + last frame held 1.4 s (3.57 s) · `trailers/gta6_t2_dance.mp4` = pre-cut of Trailer 2 150.85–152.5 s (guy in teal T-shirt + yellow cap doing a happy dance in a garage, sparks behind), 0.65x + 0.5 s hold (3.1 s). Copy to remotion/public/. Used in FrameGtaSeme. Other unused t2 shots: 148.3–149.25 dirt bike wheelie on a highway at dusk · 149.5–150.8 woman driving a convertible, passenger leaning out.

## 14 Dec
Used in FrameListWowNeed (17 Dec): overview 217.3 dungeon gate with blue banners · overview 197.0 group fight in an autumn forest · adventure 61.0 dead purple creature with golden loot beam · overview 205.2 dwarf hunter with bow + white bird pet (bird leaves ~207.3). Also checked: adventure 147.3 quest window with dwarves, 168.3 ship at harbour, 174.3 deck, 162.6 sunrise cliff (FrameListWowUneQuete, dropped as too close to FrameWowQuete).

## 16 Dec
Launch trailer extra shots: 11.65–13.45 guy in tank top + backwards cap on the phone in a marina car park (setup in FrameGtaRaccourci, from 11.75 at 0.5x; cut to seaplane ~13.5) · 48.2–50.05 dirt bike riding along the elevated rail line, leaps into the air, lands 50.1 (punch in FrameGtaRaccourci, from 48.7 at 0.5x; cut to alley bike ~50.2) · 14–15 man on a dock looking at a seaplane · 55 pink ultralight over the beach (unused).

## 17 Dec
Used in FrameWowMage (20 Dec): adventure 89.3–92.6 two players walking along a foggy beach (setup, 1x; cut from the cobblestone road at 88.5) · overview 171.6–174.3 character on a tower top leaps off and floats down with a magic slow-fall cloud (punch, 1x; continues gliding over a river/coast 175.5–178.5, cut to a ship deck at 179). Also seen: overview 48.5–51.5 warlock summons a voidwalker on red ground · adventure 274–277 characters swimming in green water · adventure 217–219 small character with arms up on a ship deck (all unused).

## 19 Dec
`trailers/gta6_t1_aerial.mp4` = pre-cut of Trailer 1 31.07–32.52 s (night aerial of Vice City: island causeway, lit streets, skyline; shot cuts at 31.03 / 32.57), 0.5x + 0.6 s hold (3.5 s) · `trailers/gta6_launch_iguana.mp4` = pre-cut of Launch trailer 20.53–21.70 s (close-up of a big green iguana crossing a road, red car approaching behind from ~21.6; cut from the lowrider at 20.50), 0.5x + 0.5 s hold (2.9 s). Copy to remotion/public/. Used in FrameGtaIguane (22 Dec). Other unused: launch 18.5–20.45 green lowrider with 3 guys · launch 55–56 pink biplane with smoke over the beach · launch 56.5–57.5 tattooed guy working out on a cable machine · launch 40–41.5 couple leaning on a red sports car.

## 20 Dec
Used in FrameListWowReveillon (23 Dec), all overview: 239.35–243.4 snowy village with snow-covered fir trees, tiny character walking (from 239.5, 0.8x; cut from lava at 239.3, to ice cave portal at 243.5) · 201.0–201.95 white polar bear in snow facing a caster (from 201.0, 0.55x; bear turns red-lit from 202.0) · 185.6–189 players lying around a campfire at night (from 185.7, 0.7x) · 13.05–14.6 small red-robed character surrounded by three giant ogres in a stone hall (punch « la belle-famille », from 13.1, 0.5x).

## 21 Dec
`trailers/wowf_ov_santa.mp4` = pre-cut of overview 192.72–193.68 s (troll mage in red-and-gold robes sitting in the snow, stands up with glowing hands; cuts 192.7 / 193.7), 0.5x + 1.5 s hold (3.43 s) · `trailers/wowf_ov_peluche.mp4` = pre-cut of overview 210.80–212.05 s (giant fluffy white-blue beast charging toward the camera at night, players behind; cut from the dungeon fight at 210.77), 0.55x + 0.6 s hold (2.9 s). Copy to remotion/public/. Used in FrameWowPeluche (24 Dec). Also seen: overview 208–210.77 two characters fighting in a stone dungeon (unused).

## 22 Dec
`trailers/gta6_t2_tonton.mp4` = pre-cut of Trailer 2 13.70–18.80 s (older man in a Hawaiian shirt by a grey pickup, talking and waving his arm; cut at 13.67 / 18.83), letterbox cropped to 1920×864 · `trailers/gta6_t2_toit.mp4` = pre-cut of Trailer 2 11.50–13.63 s (shirtless guy in camo shorts climbing a yellow ladder onto a roof by the water; cut 11.47 / 13.67), cropped + 0.6 s hold. Copy to remotion/public/. Used in FrameGtaTonton (25 Dec). Note: Trailer 2 has 108 px black bars top and bottom (crop=1920:864:0:108). Also seen: t2 10.6–11.4 same older man walking to his pickup (unused).

## 24 Dec
`trailers/gta6_launch_balcon.mp4` = pre-cut of Launch trailer 66.42–67.82 s (couple embracing on a balcony at sunset, sea behind; cuts 66.40 / 67.87), letterbox cropped 1920×960, 0.45x + 0.3 s hold (3.43 s) · `trailers/gta6_launch_boom.mp4` = pre-cut of Launch trailer 52.36–53.46 s (man with a rifle on a night rooftop, helicopter behind him explodes over the skyline from ~52.6; cuts 52.27 / 53.53), cropped, 0.5x + 0.9 s hold (3.1 s). Copy to remotion/public/. Used in FrameGtaPetards (27 Dec). Note: the Launch trailer has 60 px black bars (crop=1920:960:0:60).

## 26 Dec
`trailers/gta6_t2_muscu.mp4` = Trailer 2 38.40–41.40 s (guy bench-pressing at a beach gym, palm trees; cuts 38.3 / 41.45), letterbox cropped 1920×864 · `trailers/gta6_t2_route.mp4` = Trailer 2 34.70–38.10 s (driving POV on a sunny highway, hands on the wheel, pickup ahead, plane overhead from ~36.5; cuts 34.6 / 38.2), cropped · `trailers/gta6_t1_news.mp4` = Trailer 1 63.60–64.50 s (Weazel News LIVE aerial of a crash, overturned car, banner « NO (OVER) TURNING ZONE! »; cuts 63.57 / 64.53), 0.4x + 0.8 s hold (3.07 s). Copy to remotion/public/. Used in FrameListGtaResolutions (29 Dec). Also seen: t1 64.53–65.6 news mugshot « Confesión escrita en tinta » (purple-haired character, Spanish banner) · t1 65.7–66.9 dirt-bike wheelie crowd (unused).

## 29 Dec
`trailers/wowf_adv_serment.mp4` = pre-cut of adventure 84.24–85.76 s (night elf seen from behind on a cobblestone square, staff in hand, raises her hand like taking an oath; cuts 84.2 / 85.8), 0.5x + 0.4 s hold (3.47 s) · `trailers/wowf_ov_marchand.mp4` = pre-cut of overview 46.25–48.15 s (robed character at a shop counter, orc shopkeeper leaning behind it, spreads her arms in a shrug; crossfade in ends ~46.2, cut 48.3), 0.65x + 0.3 s hold (3.2 s). Copy to remotion/public/. Used in FrameWowSerment (1 Jan). Also seen: adventure 83.0–84.2 elf duo with glowing hands in a forest (unused).

## 30 Dec
`trailers/gta6_launch_salle.mp4` = pre-cut of Launch trailer 56.45–57.78 s (muscular shirtless guy training on a cable machine in a dark gym; cuts 56.40 / 57.83), letterbox cropped 1920×960, 0.42x + 0.2 s hold (3.4 s) · `trailers/gta6_launch_canape.mp4` = pre-cut of Launch trailer 57.88–59.18 s (guy in a tank top slumped on a sofa, snack in hand, soda cup + game controller on the table; cuts 57.83 / 59.23), cropped, 0.5x + 0.4 s hold (3.03 s). Copy to remotion/public/. Used in FrameGtaNewMe (2 Jan). Also seen: launch 59.23–60.5 two women in pink/purple ski masks holding rifles under neon light (unused).

## 31 Dec
`trailers/wowf_adv_falaise.mp4` = pre-cut of adventure 162.50–163.75 s (two characters seen from behind on a cliff top watching the sunset over the sea; crossfade in ends ~162.45, camera pushes in from ~163.7), 0.45x + 0.6 s hold (3.4 s) · `trailers/wowf_adv_bateau.mp4` = pre-cut of adventure 224.70–226.40 s (big sailing ship moving away on open sea, lighthouse behind; dissolve from the dock ends ~224.6, dissolve to the map from ~226.5), 0.6x + 0.3 s hold (3.1 s). Copy to remotion/public/. Used in FrameWowVacances (3 Jan). Note: the INDEX sheet timestamps are right; 2:42 = 162 s, not 142 s.

## 1 Jan 2027
`trailers/wowf_adv_lever.mp4` = pre-cut of adventure 26.40–28.70 s (sunrise over a meadow, tauren + a second character running off toward the sun; shot cuts at 26.2 / 28.75), 0.7x + 0.3 s hold (3.6 s) · `trailers/wowf_adv_au_sol.mp4` = pre-cut of adventure 112.75–114.30 s (red-robed character lying eyes closed on a stone floor by a fire, dwarf kneeling over them; cuts 112.7 / 114.35), cropped 1344×756 at x370 y260 and scaled to 1080p, gamma 1.25, 0.5x + 0.5 s hold (3.6 s). Used in FrameWowReprise (4 Jan). Other spotted: adventure 112.0–112.65 tauren sitting by a campfire at night in a tent village (unused).
