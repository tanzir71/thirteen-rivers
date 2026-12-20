# Thirteen Rivers

[Play on GitHub Pages](https://tanzir71.github.io/thirteen-rivers/)

## 1 · A boat on the real river

Built the static game, unmodified map reader with three-chunk lookahead, terrain and water, seeded villages, ghats, isometric camera, keyboard, touch and gamepad steering, auto cruise, keel and HUD. The strict build finished and the local production page accelerated from Sadarghat without console errors.

The coarse region planes are split into smaller gzip tiles from the original file during the build. The first ghat uses the baked mooring. The mini chart uses the fine image. Press Shift to latch throttle and Space to hold. Phone layouts get their final pass in milestone 7.

Next up is traffic, damage, scoring, menus and saves.

## 2 · Dodge shipping traffic and save arcade runs

Added route traffic, bridge piers and spans, floating obstacles, warnings, hull damage, net cutting, close passes, streaks, boat loss, past runs, a share card, export/import and alternating local saves. A boat gets a short grace period on entering a scene. Traffic is populated by deterministic route distance around the player, with simplified lateral lanes and collision response. The title uses the supplied dawn frame. PNG export comes in milestone 7.

The strict build and local production play check passed without console errors.

Next up is the job generator, dock services, navigation and day cycle.

## 3 · Take endless jobs, replenish supplies and navigate the chart

Ported the reference generator and English text with TypeScript types, six enabled job types, stages and payment, food, water, fuel, cans, rowing and tow, shops and floating market, chart, visited night launches, day cycle and lamp. The guide derives a 32 m depth grid from unmodified chunks. It is approximate and may miss shallow bends. E or Space holds alongside. Fuel is priced per full tank and the job covers departure fuel. The mooring groups local services together and the emergency tow returns directly to the nearest ghat. Played the Dhaka cargo loading stage through to the Chandpur leg.

The strict build and local production play check passed without console errors.

Next up is rescue crews, patrols and firing back.

## 4 · Board soldiers and run border rescues

Enabled hostage rescues with staged transfers, boarding, hold and escape, crews, patrol stages and searchlight mode, pooled projectiles, aim warnings, bursts, suppression, disabled engines and civilian exclusions. Use F to assist or mouse to aim. Transfers use a timed crossing. Camp art and crew seating are simplified. The last quiet deep spot is used for unsafe resumes. The browser resumed the Chandpur delivery.

The strict build and local production play check passed without console errors.

Next up is the Bay, storms, wave physics and sea rescues.

## 5 · Ride wave sets and rescue stranded crews

Enabled sea rescues, trawler loans, pickup flares, second rafts and rescue lines. Shared the reference waves between water and hull pitch, roll and height. Added exposure, sets, wind, rain, signals, water aboard, bailing and capsizing. A near-raft radius approximates sighting. The second raft is a runtime stage based on the generator modifier. Warning foam uses an advancing line.

The strict build and local production play check passed without console errors.

Next up is seasons, fleet, races and ferries.

## 6 · Choose seasons, ports and boats and enter river races

Added both majhis, seeded new runs, four seasons, 62 linked starting places and a local connection to Rangamati, boat hire and switching, ferries, seasonal fields and bars, weather, race boats, wildlife and all offer types. The baich boat is race-only. Ashore is a short interactive stop for the well or coconut, ferries are direct transfers and rivals use simple pacing. Boat switching is at the ghat. The generator allows races during cyclone season as well as monsoon, so that rule is retained.

The strict build and local production play check passed without console errors.

Next up is sound, controls, offline play, responsive layouts and PNG exports.

## 6.1 · Separate traffic hulls and improve English search metadata

Responded to two overlapping launches. Reserve full scaled footprints at spawn and before movement across all routes, smooth route turns, keep clear of piers and moored boats, and separate the player along the collision normal with tangential sliding. Damage follows closing speed and angle with a cooldown. Changed the English document title, search description, canonical and share metadata. In-game bilingual place names stay intact.

The strict build and local production play check passed without console errors.

Next up is the remainder of milestone 7 and collision regression checks in milestone 8.

## 7 · Add the four-part soundtrack, phone controls and offline play

Generated four pairs in the owner's Suno workspace using 40 existing credits and exported one track per mood using four download slots. Added crossfades and seven open recordings, licences, safe areas, landscape guidance, accessible settings, remapping, credits and a PNG share card. The service worker caches the whole map in batches after page load. Settings reports availability. Distant foliage and buildings use three geometric detail levels. Compact phone layouts adapt the supplied screen arrangements to the viewport.

The strict build and local production play check passed without console errors.

Next up is milestone 8, including collision coverage for the reported overlapping launches.

## 8 · First checks

Changed the search and share title to Thirteen Rivers | Open-World Riverboat Game in Bangladesh. Kept the game names bilingual. Delayed music and the high-resolution chart until after the first playable view. Local Chrome recorded 4.57 MB after the change. The initial 60-second desktop and phone-sized Chrome runs both passed play, pause, reload and resume at 60 fps here. Import now accepts the short past-run records from the reference harness.

Next up are the full regression suite, route checks and cross-browser checks.

## 8.1 · Simulation and browser regression checks

All ten simulation tests passed, including crossing and reversing traffic, multiple soldier pickups, turning back at each border and 12,960 pair checks with two passenger launches. The ported mission harness passed 7,560 offers and 33,760 jobs. The dock now puts steps on a bank, with moored launches and fishing boats at Sadarghat. Turns near shore check the leading end of the hull. Impact warnings use both boats’ relative motion. A lost boat leaves a raft, including when the sunk boat was on loan.

The camera retains the 70 m normal view and tightens in narrow channels. Five simulated minutes along each of the 29 shipping paths cleared 70% navigable water on desktop and landscape phone projections. Daudkandi–Sonamura was lowest at 74.0% and 71.4%. The shortest chord through the Sadarghat mooring measures 128 m, below the nominal 148 m. Barishal measures 189.5 m. The bridge is 680 m. The bake is unchanged.

Chrome and Edge both resumed after disconnecting. Fixed a Vary header mismatch on cache reads. Firefox and Playwright WebKit passed short runs. Phone-sized Chrome passed the dock, job, tab close, exact resume, PNG, replay and storage-denied checks. The latest build and short play checks passed with about 4.84 MB for the first playable view.

Next up are final balance, device-size play sessions and live site verification.

## 8.2 · Public project page and rescue controls

Updated the GitHub description, project link and topics. Added a captured sailing view, first trip, controls and a first-person About me section to the English README, drawing on Tanzir Rahman’s existing public profile. The personal account bio is unchanged.

The player can now sight a raft anywhere in the camera frame. Foam warnings stay at sea. The jetty prompt uses the same reach as the boarding check. Gate bearings follow the new gate, the race uses the offered number of rivals, and pressing the stroke button no longer applies the brake. Patrols let the boat keep retreating after the grace period. Build and desktop play passed.

Next up is the final browser pass.

## 8.3 · Final play checks

The strict build includes the simulation and scenario tests. Ran all 12 simulation tests, the full reference job harness, 29 camera route checks, a phone-sized dock-to-delivery and resume flow, and saved scenarios for boarding, camp, rafts, race, boat loss and the end screen. The flow closes the tab on the delivery leg. It does not sail the whole route to Chandpur. The expanded traffic check includes 20,880 pairs of passenger launches, with 6,400 where both are moving. The speedboat test checks reaction time at cruise. Rescue rafts, stranded dingis and camp jetties have physical contact without collision damage. Long place signs wrap clear of mission text on landscape phones.

Desktop and 844 × 390 Chrome sessions each played for 60 seconds at 60 fps here, reloaded and resumed. Measured peaks were 87 draw calls and 120,582 triangles on desktop, 100 and 139,262 at phone size. First play measured 4,839,090 bytes locally in Chrome. Firefox measured the same alone. A slower Firefox capture under simultaneous browser load included about 3 MB of background downloads. Edge resumed offline. Short play and resume sessions passed in Firefox and Playwright WebKit, including a phone-sized WebKit run.

Physical Android, iPhone, native Safari and sustained performance on a mid-range phone still need device checks. No Bangla reader review was available. Map dimensions and the simple ferry, shore, race and crew treatments remain as described above. The route sample measures navigable depth under the camera, not pixels after props and HUD are drawn.

Next release checks are real-device play and language review.

## 8.4 · Quieter engine starts

Replaced the continuous diesel loop with a quieter 2.8-second cue when the throttle engages. The cue fades out on release or braking and stops in menus. Holding throttle or cruise never repeats it. A new press can trigger the sound after 15 seconds. Motorless boats and boats without fuel stay silent.

The strict build, desktop and touch play checks, 12 simulation tests and mission harness passed. The Chrome check in `node tests/engine.mjs` measured a single 2.8-second start, no repeats on rapid taps or sustained cruise, then a separate reverse start that faded out on release.

Next up is player feedback on the balance of the diesel sound with water and music.
