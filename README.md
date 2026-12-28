# Swing Minigolf

A minigolf game for your PC. Your Kode Dot is the club: turn your wrist to aim, hold **A** and swing. It is a demo for **Swing**, the app that turns a Kode into a motion controller.

![The windmill hole](screenshot.png)

## Play

1. **[Download the game](https://github.com/luismiKode/swing-minigolf/archive/refs/heads/main.zip)** and unzip it.
2. Open `index.html` with **Chrome** or **Edge**. Nothing to install, and it works offline.
3. Open **Swing** on your Kode ([get it on the Kode marketplace](https://app.kode.diy/app/72751dca-ddb8-4532-bf2c-f8820d7aa19c)).
4. In the game, press **Conectar un Kode**, pick your Kode and accept.

If your PC opens the file in Safari or Firefox, right-click it and choose *Open with* Chrome or Edge: the others cannot connect to a Kode. The PC needs Bluetooth.

The game is in Spanish. From 1 to 8 players, with one or two Kodes.

## Without a Kode

- **Mouse:** move sideways to aim, press, pull back and release.
- **Keyboard:** arrows to aim, hold space and release.
- **Esc** pauses.

## Make your own game

`game/kode-mando.js` is the piece that talks to the Kode, with its instructions at the top (in Spanish). It is free software: GPL-3.0-or-later.

## Credits

[three.js](https://threejs.org) (MIT), and the fonts Lilita One and Alegreya Sans (OFL). Their licenses are in `licenses/`.
