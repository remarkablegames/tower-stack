import { Container, useState } from 'phaser-jsx';

import { Hud } from './Hud';
import { Overlay } from './Overlay';

export interface UiApi {
  showReady: (best: number) => void;
  showPlaying: () => void;
  showGameOver: (score: number, best: number) => void;
  setScore: (score: number) => void;
  setBest: (best: number) => void;
  showPerfect: (streak: number) => void;
  hidePerfect: () => void;
}

type UiScreen = 'ready' | 'playing' | 'over';

export function Ui({ onReady }: { onReady: (api: UiApi) => void }) {
  const [screen, setScreen] = useState<UiScreen>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [perfect, setPerfect] = useState('');
  const [perfectVisible, setPerfectVisible] = useState(false);

  onReady({
    showReady: (nextBest) => {
      setScreen('ready');
      setScore(0);
      setBest(nextBest);
      setPerfect('');
      setPerfectVisible(false);
    },
    showPlaying: () => {
      setScreen('playing');
      setScore(0);
      setPerfect('');
      setPerfectVisible(false);
    },
    showGameOver: (finalScore, nextBest) => {
      setScreen('over');
      setScore(finalScore);
      setBest(nextBest);
      setPerfect('');
      setPerfectVisible(false);
    },
    setScore,
    setBest,
    showPerfect: (streak) => {
      setPerfect(`PERFECT ×${String(streak)}`);
      setPerfectVisible(true);
    },
    hidePerfect: () => {
      setPerfectVisible(false);
    },
  });

  const playing = screen === 'playing';

  return (
    <Container ref={(container) => container.setScrollFactor(0, 0)}>
      <Hud
        visible={playing}
        score={score}
        best={best}
        perfect={perfect}
        perfectVisible={perfectVisible}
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
