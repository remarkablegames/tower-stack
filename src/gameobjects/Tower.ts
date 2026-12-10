import Phaser from 'phaser';

import { BLOCK, COLORS, GAME } from '../constants';
import { Block } from './Block';

export interface TrimPiece {
  x: number;
  width: number;
}

export type PlacementKind = 'perfect' | 'good' | 'miss';

export interface Placement {
  kind: PlacementKind;
  trims: TrimPiece[];
  landingY: number;
  seamX: number;
  seamY: number;
}

export class Tower {
  private readonly blocks: Block[] = [];
  private top: Block;

  constructor(scene: Phaser.Scene, layer: Phaser.GameObjects.Container) {
    const base = new Block(
      scene,
      GAME.WIDTH / 2,
      BLOCK.START_TOP + BLOCK.HEIGHT / 2,
      BLOCK.START_WIDTH,
      COLORS.BASE,
    );

    layer.add(base);
    this.blocks.push(base);
    this.top = base;
  }

  get floors(): number {
    return this.blocks.length - 1;
  }

  get topSurfaceY(): number {
    return this.top.y - BLOCK.HEIGHT / 2;
  }

  get nextWidth(): number {
    return this.top.blockWidth;
  }

  place(block: Block): Placement {
    const topLeft = this.top.left;
    const topRight = this.top.right;
    const topCenter = (topLeft + topRight) / 2;
    const topSurfaceY = this.topSurfaceY;
    const landingY = topSurfaceY - BLOCK.HEIGHT / 2;

    const overlapLeft = Math.max(topLeft, block.left);
    const overlapRight = Math.min(topRight, block.right);
    const overlapWidth = overlapRight - overlapLeft;

    if (overlapWidth < BLOCK.MIN_WIDTH) {
      return {
        kind: 'miss',
        trims: [],
        landingY,
        seamX: topCenter,
        seamY: topSurfaceY,
      };
    }

    const blockCenter = block.left + block.blockWidth / 2;
    const perfect =
      Math.abs(blockCenter - topCenter) <= BLOCK.PERFECT_TOLERANCE;

    let width = overlapWidth;
    let centerX = overlapLeft + overlapWidth / 2;
    const trims: TrimPiece[] = [];

    if (perfect) {
      width = Math.min(
        BLOCK.MAX_WIDTH,
        this.top.blockWidth + BLOCK.PERFECT_REGROW,
      );
      centerX = topCenter;
    } else {
      if (block.left < overlapLeft) {
        trims.push({
          x: (block.left + overlapLeft) / 2,
          width: overlapLeft - block.left,
        });
      }

      if (block.right > overlapRight) {
        trims.push({
          x: (overlapRight + block.right) / 2,
          width: block.right - overlapRight,
        });
      }
    }

    block.setBlockWidth(width);
    block.x = centerX;
    block.y = landingY;

    this.blocks.push(block);
    this.top = block;

    return {
      kind: perfect ? 'perfect' : 'good',
      trims,
      landingY,
      seamX: centerX,
      seamY: topSurfaceY,
    };
  }
}
