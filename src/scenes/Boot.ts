import Phaser from 'phaser';

import { KEY } from '../constants';

export class Boot extends Phaser.Scene {
  constructor() {
    super(KEY.SCENE.BOOT);
  }

  preload() {
    this.load.font({
      key: 'Figtree',
      url: 'fonts/Figtree-VariableFont_wght.ttf',
      format: 'truetype',
      descriptors: { weight: '300 900', style: 'normal' },
    });
  }

  create() {
    this.scene.start(KEY.SCENE.GAME);
  }
}
