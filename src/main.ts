import Phaser from 'phaser';

import { GAME } from './constants';
import { Boot, Game } from './scenes';

new Phaser.Game({
  width: GAME.WIDTH,
  height: GAME.HEIGHT,
  title: 'Tower Stack',
  url: import.meta.env.VITE_APP_HOMEPAGE,
  version: import.meta.env.VITE_APP_VERSION,
  scene: [Boot, Game],
  disableContextMenu: import.meta.env.PROD,
  backgroundColor: '#070b18',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
});
