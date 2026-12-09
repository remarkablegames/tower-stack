import Phaser from 'phaser';

import { BLOCK } from '../constants';
import { darkenColor } from '../utils';

export class Block extends Phaser.GameObjects.Container {
  readonly color: number;

  private readonly blockBody: Phaser.GameObjects.Rectangle;
  private readonly blockShine: Phaser.GameObjects.Rectangle;
  private readonly blockShade: Phaser.GameObjects.Rectangle;
  private readonly blockShadow: Phaser.GameObjects.Rectangle;
  private currentWidth: number;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    width: number,
    color: number,
  ) {
    super(scene, x, y);

    this.color = color;
    this.currentWidth = width;

    this.blockShadow = new Phaser.GameObjects.Rectangle(
      scene,
      0,
      5,
      width,
      BLOCK.HEIGHT,
      0x05070f,
      0.22,
    ).setRounded(BLOCK.RADIUS);

    this.blockBody = new Phaser.GameObjects.Rectangle(
      scene,
      0,
      0,
      width,
      BLOCK.HEIGHT,
      color,
    )
      .setRounded(BLOCK.RADIUS)
      .setStrokeStyle(1.5, darkenColor(color, 0.38), 0.7);

    this.blockShine = new Phaser.GameObjects.Rectangle(
      scene,
      0,
      -BLOCK.HEIGHT / 2 + 5,
      Math.max(width - 16, 2),
      3,
      0xffffff,
      0.32,
    ).setRounded(1.5);

    this.blockShade = new Phaser.GameObjects.Rectangle(
      scene,
      0,
      BLOCK.HEIGHT / 2 - 5,
      Math.max(width - 12, 2),
      4,
      darkenColor(color, 0.42),
      0.28,
    ).setRounded(2);

    this.add([
      this.blockShadow,
      this.blockBody,
      this.blockShine,
      this.blockShade,
    ]);
  }

  get blockWidth(): number {
    return this.currentWidth;
  }

  get left(): number {
    return this.x - this.currentWidth / 2;
  }

  get right(): number {
    return this.x + this.currentWidth / 2;
  }

  setBlockWidth(width: number): void {
    this.currentWidth = Math.max(width, 2);

    this.blockBody.setSize(this.currentWidth, BLOCK.HEIGHT);
    this.blockShadow.setSize(this.currentWidth, BLOCK.HEIGHT);
    this.blockShine.setSize(Math.max(this.currentWidth - 16, 2), 3);
    this.blockShade.setSize(Math.max(this.currentWidth - 12, 2), 4);
  }
}
