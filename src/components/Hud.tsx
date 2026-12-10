import { Container, Text } from 'phaser-jsx';

import { COLORS, FONT, GAME } from '../constants';

interface HudProps {
  visible: boolean;
  score: number;
  best: number;
  callout: string;
  calloutVisible: boolean;
  calloutColor: string;
}

export function Hud({
  visible,
  score,
  best,
  callout,
  calloutVisible,
  calloutColor,
}: HudProps) {
  return (
    <Container visible={visible}>
      <Text
        x={26}
        y={24}
        text={`SCORE ${String(score)}`}
        originX={0}
        originY={0}
        style={{
          fontFamily: FONT,
          fontSize: 22,
          fontStyle: 'bold',
          color: COLORS.TEXT,
          letterSpacing: 2,
          shadow: {
            offsetX: 0,
            offsetY: 2,
            color: '#030611',
            blur: 4,
            fill: true,
          },
        }}
      />

      <Text
        x={GAME.WIDTH - 26}
        y={24}
        text={`BEST ${String(best)}`}
        originX={1}
        originY={0}
        style={{
          fontFamily: FONT,
          fontSize: 22,
          fontStyle: 'bold',
          color: COLORS.MUTED,
          letterSpacing: 2,
          shadow: {
            offsetX: 0,
            offsetY: 2,
            color: '#030611',
            blur: 4,
            fill: true,
          },
        }}
      />

      <Text
        x={GAME.WIDTH / 2}
        y={142}
        text={callout}
        visible={calloutVisible}
        originX={0.5}
        originY={0.5}
        style={{
          fontFamily: FONT,
          fontSize: 25,
          fontStyle: 'bold',
          color: calloutColor,
          letterSpacing: 3,
          stroke: '#10162c',
          strokeThickness: 4,
          shadow: {
            offsetX: 0,
            offsetY: 3,
            color: '#030611',
            blur: 8,
            stroke: true,
            fill: true,
          },
        }}
      />
    </Container>
  );
}
