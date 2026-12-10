import type Phaser from 'phaser';
import {
  Container,
  Rectangle,
  Text,
  useEffect,
  useRef,
  useScene,
} from 'phaser-jsx';

import { COLORS, FONT, GAME } from '../constants';

interface OverlayProps {
  visible: boolean;
  ready: boolean;
  score: number;
  best: number;
}

const PANEL_WIDTH = 420;
const PANEL_HEIGHT = 440;

export function Overlay({ visible, ready, score, best }: OverlayProps) {
  const scene = useScene();
  const promptRef = useRef<Phaser.GameObjects.Text>();

  useEffect(() => {
    if (!visible || !promptRef.current) {
      return;
    }

    const prompt = promptRef.current;
    const tween = scene.tweens.add({
      targets: prompt,
      alpha: 0.45,
      duration: 760,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    return () => {
      tween.stop();
      prompt.setAlpha(1);
    };
  }, [visible, scene]);

  const floorLabel = score === 1 ? 'floor' : 'floors';

  return (
    <Container visible={visible}>
      <Rectangle
        ref={(rectangle) => rectangle.setSize(GAME.WIDTH, GAME.HEIGHT)}
        x={0}
        y={0}
        width={GAME.WIDTH}
        height={GAME.HEIGHT}
        fillColor={0x03050d}
        fillAlpha={0.66}
        originX={0}
        originY={0}
      />

      <Rectangle
        ref={(panel) =>
          panel
            .setSize(PANEL_WIDTH, PANEL_HEIGHT)
            .setRounded(28)
            .setStrokeStyle(1.5, 0x56669a, 0.55)
        }
        x={GAME.WIDTH / 2}
        y={GAME.HEIGHT / 2 - 10}
        width={PANEL_WIDTH}
        height={PANEL_HEIGHT}
        fillColor={COLORS.PANEL}
        fillAlpha={0.95}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={224}
        text={ready ? 'TOWER\nSTACK' : 'GAME\nOVER'}
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 58,
          fontStyle: 'bold',
          color: COLORS.TEXT,
          align: 'center',
          lineSpacing: 2,
          letterSpacing: 2,
          shadow: {
            offsetX: 0,
            offsetY: 6,
            color: '#03050d',
            blur: 14,
            fill: true,
          },
        }}
      />

      <Rectangle
        ref={(rule) => rule.setSize(112, 3).setRounded(1.5)}
        x={GAME.WIDTH / 2}
        y={316}
        width={112}
        height={3}
        fillColor={0xffd166}
        fillAlpha={0.8}
        originX={0.5}
        originY={0.5}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={366}
        text={
          ready
            ? 'Drop each block as close\nto the one below as you can.'
            : `You built ${String(score)} ${floorLabel}.`
        }
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 19,
          color: COLORS.MUTED,
          align: 'center',
          lineSpacing: 4,
        }}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={428}
        text={ready ? `BEST ${String(best)}` : `SCORE ${String(score)}`}
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 34,
          fontStyle: 'bold',
          color: COLORS.GOLD,
          letterSpacing: 2,
          shadow: {
            offsetX: 0,
            offsetY: 3,
            color: '#03050d',
            blur: 7,
            fill: true,
          },
        }}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={460}
        text={ready ? '' : `BEST ${String(best)}`}
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 18,
          fontStyle: 'bold',
          color: COLORS.MUTED,
          letterSpacing: 2,
        }}
      />

      <Text
        ref={promptRef}
        x={GAME.WIDTH / 2}
        y={500}
        text={ready ? 'TAP TO PLAY' : 'TAP TO RETRY'}
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 26,
          fontStyle: 'bold',
          color: COLORS.TEXT,
          letterSpacing: 3,
          shadow: {
            offsetX: 0,
            offsetY: 3,
            color: '#03050d',
            blur: 8,
            fill: true,
          },
        }}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={530}
        text={
          ready
            ? 'Tap, click, or press Space'
            : 'Perfect drops rebuild your width'
        }
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 16,
          color: COLORS.MUTED,
          letterSpacing: 1,
        }}
      />
    </Container>
  );
}
