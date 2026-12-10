import Phaser from 'phaser';
import { render } from 'phaser-jsx';

import { Ui, type UiApi } from '../components';
import { BLOCK, CAMERA, COLORS, GAME, KEY, SPEED } from '../constants';
import { Block, type Placement, Tower } from '../gameobjects';
import {
  darkenColor,
  interpolateColor,
  loadBestScore,
  recordWavedashProgress,
  saveBestScore,
  Sfx,
  submitWavedashScore,
  syncWavedashBest,
} from '../utils';

type GameState = 'ready' | 'playing' | 'over';

export class Game extends Phaser.Scene {
  private state: GameState = 'ready';
  private readonly sfx = new Sfx();

  private ui!: UiApi;
  private gameLayer!: Phaser.GameObjects.Container;
  private sky!: Phaser.GameObjects.Graphics;
  private stars!: Phaser.GameObjects.Container;
  private tower!: Tower;
  private movingBlock: Block | null = null;

  private moveDirection = 1;
  private moveSpeed: number = SPEED.BASE;
  private score = 0;
  private best = 0;
  private perfectStreak = 0;
  private dropping = false;
  private inputLockedUntil = 0;
  private calloutTimer: Phaser.Time.TimerEvent | null = null;

  constructor() {
    super(KEY.SCENE.GAME);
  }

  private loadMusic() {
    this.load.audio(KEY.AUDIO.MUSIC, ['audio/music.ogg', 'audio/music.mp3']);
    this.load.once(`filecomplete-audio-${KEY.AUDIO.MUSIC}`, () => {
      this.sound.play(KEY.AUDIO.MUSIC, { loop: true, volume: 0.5 });
    });
    this.load.start();
  }

  create() {
    this.loadMusic();
    this.best = loadBestScore();

    this.createBackdrop();
    this.gameLayer = this.add.container(0, 0);
    this.resetBoard();
    this.updateSky(0);
    this.bindInput();

    render(
      <Ui
        onReady={(api) => {
          this.ui = api;
        }}
      />,
      this,
    );

    this.ui.showReady(this.best);

    void syncWavedashBest().then((best) => {
      if (best === null || best <= this.best) {
        return;
      }

      this.best = best;
      this.ui.setBest(best);
    });
  }

  update(_time: number, delta: number) {
    if (this.state !== 'playing' || !this.movingBlock || this.dropping) {
      return;
    }

    const block = this.movingBlock;
    const elapsed = Math.min(delta, 50) / 1000;
    block.x += this.moveDirection * this.moveSpeed * elapsed;

    const half = block.blockWidth / 2;
    const minX = half;
    const maxX = GAME.WIDTH - half;

    if (block.x <= minX) {
      block.x = minX;
      this.moveDirection = 1;
    } else if (block.x >= maxX) {
      block.x = maxX;
      this.moveDirection = -1;
    }
  }

  private createBackdrop() {
    this.sky = this.add.graphics().setScrollFactor(0);

    this.stars = this.add.container(0, 0);

    for (let index = 0; index < 48; index += 1) {
      const star = this.add.circle(
        Phaser.Math.Between(12, GAME.WIDTH - 12),
        Phaser.Math.Between(18, GAME.HEIGHT - 240),
        Phaser.Math.FloatBetween(0.8, 2.2),
        0xffffff,
        Phaser.Math.FloatBetween(0.35, 0.95),
      );
      this.stars.add(star);
    }

    this.stars.setScrollFactor(0, 0, true);
    this.stars.setAlpha(0);
  }

  private updateSky(floor: number) {
    const { HORIZON_GLOW, PHASE_FLOORS, PHASES } = COLORS.SKY;
    const position = Math.max(0, floor) / PHASE_FLOORS;
    const step = Math.floor(position);
    const index = step % PHASES.length;
    const t = position - step;
    const from = PHASES[index] ?? PHASES[0];
    const to = PHASES[(index + 1) % PHASES.length] ?? PHASES[0];

    const top = interpolateColor(from.TOP, to.TOP, t);
    const bottom = interpolateColor(from.BOTTOM, to.BOTTOM, t);
    const orb = interpolateColor(from.ORB, to.ORB, t);

    this.sky.clear();
    this.sky.fillGradientStyle(top, top, bottom, bottom, 1, 1, 1, 1);
    this.sky.fillRect(0, 0, GAME.WIDTH, GAME.HEIGHT);

    this.sky.fillStyle(HORIZON_GLOW, Phaser.Math.Linear(from.GLOW, to.GLOW, t));
    this.sky.fillCircle(GAME.WIDTH / 2, GAME.HEIGHT - 60, 260);

    this.sky.fillStyle(orb, Phaser.Math.Linear(from.HALO, to.HALO, t));
    this.sky.fillCircle(GAME.WIDTH - 92, 118, 65);
    this.sky.fillStyle(orb, 0.95);
    this.sky.fillCircle(GAME.WIDTH - 92, 118, 31);

    this.stars.setAlpha(Phaser.Math.Linear(from.STARS, to.STARS, t));
  }

  private resetBoard() {
    this.tweens.killTweensOf(this.gameLayer.list);
    this.tweens.killTweensOf(this.cameras.main);
    this.gameLayer.removeAll(true);

    this.cameras.main.resetFX();
    this.cameras.main.scrollY = 0;

    this.time.removeAllEvents();
    this.calloutTimer = null;
    this.movingBlock = null;
    this.dropping = false;
    this.perfectStreak = 0;

    const ground = this.add.rectangle(
      GAME.WIDTH / 2,
      BLOCK.START_TOP + BLOCK.HEIGHT + 24,
      GAME.WIDTH + 80,
      48,
      COLORS.GROUND,
    );
    this.gameLayer.add(ground);

    const groundLine = this.add.rectangle(
      GAME.WIDTH / 2,
      BLOCK.START_TOP + BLOCK.HEIGHT + 1,
      GAME.WIDTH,
      2,
      0xffffff,
      0.12,
    );
    this.gameLayer.add(groundLine);

    this.tower = new Tower(this, this.gameLayer);
  }

  private bindInput() {
    this.input.on('pointerdown', this.handlePress);
    this.input.keyboard?.on('keydown-SPACE', this.handleKeyPress);
    this.input.keyboard?.on('keydown-ENTER', this.handleKeyPress);
    this.input.keyboard?.addCapture([
      Phaser.Input.Keyboard.KeyCodes.SPACE,
      Phaser.Input.Keyboard.KeyCodes.ENTER,
    ]);
  }

  private handleKeyPress = (event: KeyboardEvent) => {
    if (event.repeat) {
      return;
    }

    this.handlePress();
  };

  private handlePress = () => {
    if (this.time.now < this.inputLockedUntil) {
      return;
    }

    switch (this.state) {
      case 'ready':
      case 'over':
        this.startGame();
        break;

      case 'playing':
        this.dropBlock();
        break;
    }
  };

  private startGame() {
    this.sfx.play('start');
    this.state = 'playing';
    this.score = 0;

    this.resetBoard();
    this.updateSky(0);

    this.ui.showPlaying();
    this.ui.setBest(this.best);

    this.inputLockedUntil = this.time.now + 180;
    this.spawnMovingBlock();
  }

  private spawnMovingBlock() {
    if (this.state !== 'playing') {
      return;
    }

    const width = this.tower.nextWidth;
    const fromLeft = this.tower.floors % 2 === 0;
    const color =
      COLORS.BLOCKS[this.tower.floors % COLORS.BLOCKS.length] ?? COLORS.BASE;
    const half = width / 2;

    const block = new Block(
      this,
      fromLeft ? half : GAME.WIDTH - half,
      this.tower.topSurfaceY - BLOCK.HEIGHT / 2 - BLOCK.HOVER_GAP,
      width,
      color,
    );

    this.gameLayer.add(block);
    this.movingBlock = block;
    this.moveDirection = fromLeft ? 1 : -1;
    this.moveSpeed = Math.min(
      SPEED.MAX,
      SPEED.BASE + this.tower.floors * SPEED.INCREASE,
    );
    this.dropping = false;

    block.setAlpha(0);
    this.tweens.add({
      targets: block,
      alpha: 1,
      duration: 140,
      ease: 'Quad.easeOut',
    });
  }

  private dropBlock() {
    if (!this.movingBlock || this.dropping) {
      return;
    }

    this.dropping = true;
    const block = this.movingBlock;
    this.sfx.play('drop');

    this.tweens.add({
      targets: block,
      y: this.tower.topSurfaceY - BLOCK.HEIGHT / 2,
      duration: 105,
      ease: 'Quad.easeIn',
      onComplete: () => {
        this.resolveLanding(block);
      },
    });
  }

  private resolveLanding(block: Block) {
    if (this.state !== 'playing') {
      return;
    }

    const placement = this.tower.place(block);

    if (placement.kind === 'miss') {
      this.gameOver(block);
      return;
    }

    this.score += 1;
    this.movingBlock = null;

    this.squashBlock(block);
    this.spawnTrims(placement, block.color);

    if (placement.kind === 'perfect') {
      this.perfectStreak += 1;
      this.sfx.play('perfect');
      this.spawnSeamFlash(placement, block.blockWidth);
      this.spawnBurst(placement.seamX, placement.seamY, block.color);
      this.showCallout(() => {
        this.ui.showPerfect(this.perfectStreak);
      });
    } else {
      this.perfectStreak = 0;
      this.sfx.play('land');
      this.showCallout(() => {
        this.ui.showGood();
      });

      const trimmedWidth = placement.trims.reduce(
        (total, trim) => total + trim.width,
        0,
      );
      if (trimmedWidth > 14) {
        this.cameras.main.shake(90, 0.0035);
      }
    }

    recordWavedashProgress({
      score: this.score,
      perfectStreak: this.perfectStreak,
      perfect: placement.kind === 'perfect',
    });

    if (this.score > this.best) {
      this.best = this.score;
      saveBestScore(this.best);
      this.ui.setBest(this.best);
    }

    this.ui.setScore(this.score);
    this.updateSky(this.score);
    this.updateCamera();

    this.time.delayedCall(210, () => {
      if (this.state === 'playing') {
        this.spawnMovingBlock();
      }
    });
  }

  private showCallout(show: () => void) {
    this.calloutTimer?.remove(false);
    show();
    this.calloutTimer = this.time.delayedCall(700, () => {
      this.ui.hideCallout();
      this.calloutTimer = null;
    });
  }

  private updateCamera() {
    const targetScroll = Math.min(0, this.tower.topSurfaceY - CAMERA.FOCUS_Y);

    this.tweens.add({
      targets: this.cameras.main,
      scrollY: targetScroll,
      duration: CAMERA.FOLLOW_MS,
      ease: 'Sine.easeOut',
    });
  }

  private squashBlock(block: Block) {
    this.tweens.add({
      targets: block,
      scaleX: 1.035,
      scaleY: 0.86,
      duration: 60,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private spawnTrims(placement: Placement, color: number) {
    for (const trim of placement.trims) {
      if (trim.width < 0.8) {
        continue;
      }

      const piece = this.add.rectangle(
        trim.x,
        placement.landingY,
        trim.width,
        BLOCK.HEIGHT,
        darkenColor(color, 0.12),
        0.96,
      );
      piece.setRounded(Math.min(BLOCK.RADIUS, trim.width / 2));
      piece.setStrokeStyle(1, darkenColor(color, 0.45), 0.5);
      this.gameLayer.add(piece);

      const direction = trim.x < placement.seamX ? -1 : 1;
      this.tweens.add({
        targets: piece,
        x: trim.x + direction * Phaser.Math.Between(40, 120),
        y: placement.landingY + Phaser.Math.Between(180, 300),
        angle: direction * Phaser.Math.Between(50, 150),
        alpha: 0,
        duration: Phaser.Math.Between(450, 650),
        ease: 'Quad.easeIn',
        onComplete: () => {
          piece.destroy();
        },
      });
    }
  }

  private spawnSeamFlash(placement: Placement, width: number) {
    const flash = this.add.rectangle(
      placement.seamX,
      placement.seamY,
      Math.max(width - 8, 4),
      3,
      0xffffff,
      0.9,
    );
    flash.setRounded(1.5);
    this.gameLayer.add(flash);

    this.tweens.add({
      targets: flash,
      alpha: 0,
      scaleX: 1.3,
      duration: 280,
      ease: 'Quad.easeOut',
      onComplete: () => {
        flash.destroy();
      },
    });
  }

  private spawnBurst(x: number, y: number, color: number) {
    for (let index = 0; index < 12; index += 1) {
      const spark = this.add.circle(
        x,
        y,
        Phaser.Math.FloatBetween(1.5, 3.5),
        index % 3 === 0 ? 0xffffff : color,
        1,
      );
      this.gameLayer.add(spark);

      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const distance = Phaser.Math.Between(28, 92);

      this.tweens.add({
        targets: spark,
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance - 12,
        angle: Phaser.Math.Between(-180, 180),
        alpha: 0,
        scaleX: 0.2,
        scaleY: 0.2,
        duration: Phaser.Math.Between(320, 620),
        ease: 'Cubic.easeOut',
        onComplete: () => {
          spark.destroy();
        },
      });
    }
  }

  private gameOver(block: Block) {
    this.state = 'over';
    this.movingBlock = null;

    void submitWavedashScore(Math.max(this.score, this.best));

    recordWavedashProgress({
      score: this.score,
      perfectStreak: this.perfectStreak,
      perfect: false,
    });

    this.calloutTimer?.remove(false);
    this.calloutTimer = null;

    this.ui.showMiss();
    this.sfx.play('gameover');

    this.cameras.main.shake(180, 0.006);
    this.cameras.main.flash(120, 255, 96, 96, false);

    this.inputLockedUntil = this.time.now + 800;

    this.tweens.add({
      targets: block,
      x: block.x + this.moveDirection * 220,
      y: block.y + 300,
      angle: this.moveDirection * 75,
      alpha: 0,
      duration: 700,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        block.destroy();
      },
    });

    this.time.delayedCall(520, () => {
      if (this.state !== 'over') {
        return;
      }

      this.ui.showGameOver(this.score, this.best);
    });
  }
}
