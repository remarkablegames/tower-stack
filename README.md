<p align="center">
  <img src="public/cover.jpeg" width="500" alt="Tower Stack">
</p>

# Tower Stack

[![release](https://img.shields.io/github/v/release/remarkablegames/tower-stack)](https://github.com/remarkablegames/tower-stack/releases)
[![build](https://github.com/remarkablegames/tower-stack/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/tower-stack/actions/workflows/build.yml)

🧱 Drop blocks, stack your tower, and beat your best score. Time each move carefully as perfect drops keep your tower wide, while every miss makes the next one trickier.

Play in your browser:

- [Wavedash](https://wavedash.com/games/tower-stack)
- [itch.io](https://remarkablegames.itch.io/tower-stack)
- [remarkablegames](https://remarkablegames.org/tower-stack/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/tower-stack/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/tower-stack/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/tower-stack/releases/latest/download/linux.zip)

Read the [blog post](https://remarkablegames.org/posts/tower-stack/).

## Features

- Drop blocks with a tap, click, <kbd>Space</kbd>, or <kbd>Enter</kbd>
- Land perfect drops to keep your tower wide and build a **PERFECT ×N** streak
- Watch the pace pick up as your tower grows, with the camera following you upward
- Stack against a changing dusk-to-night sky, complete with stars and a moon
- Enjoy squash animations, sparkles, screen effects, and sound effects
- Track your best score, saved between sessions
- Play with pointer or keyboard controls, scaled for portrait screens

## Credits

- [Coral Coastline](https://pixabay.com/music/reggae-coral-coastline-367758/)
- [Figtree](https://fonts.google.com/specimen/Figtree)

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
