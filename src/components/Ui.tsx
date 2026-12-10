import { Container, useState } from 'phaser-jsx';

import { COLORS } from '../constants';
import { Hud } from './Hud';
import { Overlay } from './Overlay';

export interface UiApi {
  showReady: (best: number) => void;
  showPlaying: () => void;
  showGameOver: (score: number, best: number) => void;
  setScore: (score: number) => void;
  setBest: (best: number) => void;
  showPerfect: (streak: number) => void;
  showGood: () => void;
  showMiss: () => void;
  hideCallout: () => void;
}

type UiScreen = 'ready' | 'playing' | 'over';

export function Ui({ onReady }: { onReady: (api: UiApi) => void }) {
  const [screen, setScreen] = useState<UiScreen>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [callout, setCallout] = useState('');
  const [calloutVisible, setCalloutVisible] = useState(false);
  const [calloutColor, setCalloutColor] = useState<string>(COLORS.GOLD);

  onReady({
    showReady: (nextBest) => {
      setScreen('ready');
      setScore(0);
      setBest(nextBest);
      setCallout('');
      setCalloutVisible(false);
    },
    showPlaying: () => {
      setScreen('playing');
      setScore(0);
      setCallout('');
      setCalloutVisible(false);
    },
    showGameOver: (finalScore, nextBest) => {
      setScreen('over');
      setScore(finalScore);
      setBest(nextBest);
      setCallout('');
      setCalloutVisible(false);
    },
    setScore,
    setBest,
    showPerfect: (streak) => {
      setCallout(`PERFECT ×${String(streak)}`);
      setCalloutColor(COLORS.GOLD);
      setCalloutVisible(true);
    },
    showGood: () => {
      setCallout('GOOD');
      setCalloutColor(COLORS.TEXT);
      setCalloutVisible(true);
    },
    showMiss: () => {
      setCallout('MISS');
      setCalloutColor(COLORS.MISS);
      setCalloutVisible(true);
    },
    hideCallout: () => {
      setCalloutVisible(false);
    },
  });

  const playing = screen === 'playing';

  return (
    <Container ref={(container) => container.setScrollFactor(0, 0)}>
      <Hud
        visible={playing}
        score={score}
        best={best}
        callout={callout}
        calloutVisible={calloutVisible}
        calloutColor={calloutColor}
      />

      <Overlay
        visible={!playing}
        ready={screen === 'ready'}
        score={score}
        best={best}
      />
    </Container>
  );
}
