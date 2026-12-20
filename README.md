# Thirteen Rivers

[**Play in your browser**](https://tanzir71.github.io/thirteen-rivers/) · [Controls](#controls) · [About me](#about-me)

Thirteen Rivers is an open-world riverboat game set in Bangladesh. You start at Sadarghat in Dhaka, at the helm of a small motorized nouka. A close pass with a passenger launch earns points. A few metres too close and you’ll be paying for hull repairs.

[![Leaving Sadarghat in a nouka, past two passenger launches and fishing boats on the Buriganga](readme/sadarghat.png)](https://tanzir71.github.io/thirteen-rivers/)

## Your first trip

Choose **New run**, keep Sadarghat as your starting point and enter `ilish-4821` as the seed. Select **Set out**, then **Moor** and **Jobs**. Take the school books to Chandpur. Hold **E** to load them, then follow the arrow downriver. The route is long enough that you’ll want to watch the fuel gauge.

You can also cast off without taking a job. Head south through the Sundarbans, try a monsoon boat race or take a trawler into the Bay of Bengal. Each of the [13 boats](src/tuning.ts) handles differently. A dingi can take a shortcut through shallows that will ground a passenger launch.

A run lasts until you lose your third boat or end it yourself. Progress stays in this browser. You can export your records from **Past runs** and save your route as a PNG. After the offline download finishes, **Settings** shows when you can play without a connection.

## Controls

| Action                     | Keyboard and mouse  | Touch                 |
| -------------------------- | ------------------- | --------------------- |
| Steer                      | A / D or arrow keys | Drag the left stick   |
| Accelerate or reverse      | W / S               | Hold Go or drag down  |
| Cruise                     | Shift               | Double-tap Go         |
| Brake or hold alongside    | Space               | Pull the stick down   |
| Moor, load or throw a line | E                   | Use the action button |
| Open the chart             | M                   | Tap the small map     |
| Bail water                 | B                   | Hold Bail             |
| Fire with soldiers aboard  | F or aim and click  | Hold Fire             |
| Pause                      | Esc                 | Tap Pause             |

## About me

I’m [Tanzir Rahman](https://tanziro.com/), a UX and product design engineer. I studied economics, worked with data and eventually found my way into designing software for people who use it all day.

At work I design tools for financial analysts. In Thirteen Rivers, the design question is a little different. Can you tell whether you’ll clear the bow of a launch while you still have time to turn?

[Portfolio](https://tanziro.com/) · [More projects](https://github.com/tanzir71)

## Running the project

The game uses TypeScript, Three.js and WebGL. Boat motion and collisions run at a fixed 60 Hz. The world loads in chunks as you travel. River widths, depths and borders are simplified for play. Never use the game for navigation.

With Node.js 24 installed, run `npm ci` and `npm run dev` for local development. To check a production build, run the following commands.

```sh
npm run build
npm test
npm run routes
npm run preview -- --host 127.0.0.1 --port 7313
```

With the preview running and Chrome installed, run `npm run play` and `npm run flows` in another terminal. The first checks desktop and phone-sized play sessions. The second checks dock services, mid-job recovery, the share card and blocked storage. Run `npm run scenarios` to exercise rescues, boat races and sinking with saved games.

GitHub Pages serves the static [docs](docs) directory on `main`. The build uses relative URLs so the game can run from a subdirectory.

[Map, music and sound credits](handover/credits.md) · [Development notes](handover/STATUS.md)
