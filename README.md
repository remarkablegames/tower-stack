<p align="center">
  <img src="public/logo192.png" alt="Tower Stack">
</p>

# Tower Stack

[![release](https://img.shields.io/github/v/release/remarkablegames/tower-stack)](https://github.com/remarkablegames/tower-stack/releases)
[![build](https://github.com/remarkablegames/tower-stack/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/tower-stack/actions/workflows/build.yml)

🧱 Tap to drop each block and build the tallest tower you can. Time your moves, keep your balance, and beat your best score!

Play in your browser:

- [remarkablegames](https://remarkablegames.org/tower-stack/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/tower-stack/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/tower-stack/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/tower-stack/releases/latest/download/linux.zip)

## Features

- Tap/click/Space/Enter to drop blocks, with overlap trimming and falling debris.
- Perfect drops snap into place, rebuild width, and show a **PERFECT ×N** streak.
- Speed ramps up as the tower grows and camera follows upward.
- Dusk-to-night procedural backdrop with stars, moon, glow, and color transitions.
- Squash animations, sparkle bursts, screen shake/flash, and WebAudio sound effects.
- Polished HUD plus ready/game-over overlays.
- Best score persisted in localStorage.
- Pointer and keyboard controls with portrait 540×720 scaling.

## Prerequisites

[nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
brew install nvm
```

## Install

Clone the repository:

```sh
git clone https://github.com/remarkablegames/tower-stack.git
cd tower-stack
```

Install the dependencies:

```sh
npm install
```

Update the files:

- [ ] `README.md`
- [ ] `index.html`
- [ ] `package.json`
- [ ] `public/*.png`
- [ ] `public/favicon.svg`
- [ ] `public/manifest.webmanifest`
- [ ] `src/main.ts`

## Environment Variables

Update the environment variables:

```sh
cp .env .env.local
```

Update the **Secrets** in the repository **Settings**.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the game in the development mode.

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.

You will also see any errors in the console.

### `npm run build`

Builds the game for production to the `dist` folder.

It correctly bundles in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

Your game is ready to be deployed!

### `npm run bundle`

Builds the game and compresses the contents into a ZIP archive in the `dist` folder.

Your game can be uploaded to your server, [itch.io](https://itch.io/), etc.

## License

[MIT](LICENSE)
