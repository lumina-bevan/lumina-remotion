import './index.css';
import { Composition, Sequence } from 'remotion';
import { Intro } from './scenes/Intro';
import { Architecture } from './scenes/Architecture';
import { Features } from './scenes/Features';
import { DataFlow } from './scenes/DataFlow';
import { TradeShowcase } from './scenes/TradeShowcase';
import { PrivateShowcase } from './scenes/PrivateShowcase';
import { Outro } from './scenes/Outro';

// Scene durations in frames (at 30fps)
const SCENE_DURATIONS = {
  intro: 120,           // 4 seconds
  features: 150,        // 5 seconds
  tradeShowcase: 360,   // 12 seconds (3 phases)
  privateShowcase: 300, // 10 seconds (3 phases)
  architecture: 180,    // 6 seconds
  dataFlow: 180,        // 6 seconds
  outro: 120,           // 4 seconds
};

const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);

// Full video composition
const LuminaShowcase: React.FC = () => {
  let currentFrame = 0;

  return (
    <>
      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.intro}>
        <Intro />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.intro) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.features}>
        <Features />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.features) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.tradeShowcase}>
        <TradeShowcase />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.tradeShowcase) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.privateShowcase}>
        <PrivateShowcase />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.privateShowcase) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.architecture}>
        <Architecture />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.architecture) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.dataFlow}>
        <DataFlow />
      </Sequence>

      {(currentFrame += SCENE_DURATIONS.dataFlow) && null}

      <Sequence from={currentFrame} durationInFrames={SCENE_DURATIONS.outro}>
        <Outro />
      </Sequence>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full showcase video */}
      <Composition
        id="LuminaShowcase"
        component={LuminaShowcase}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Individual scenes for preview */}
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={SCENE_DURATIONS.intro}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Features"
        component={Features}
        durationInFrames={SCENE_DURATIONS.features}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TradeShowcase"
        component={TradeShowcase}
        durationInFrames={SCENE_DURATIONS.tradeShowcase}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="PrivateShowcase"
        component={PrivateShowcase}
        durationInFrames={SCENE_DURATIONS.privateShowcase}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Architecture"
        component={Architecture}
        durationInFrames={SCENE_DURATIONS.architecture}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="DataFlow"
        component={DataFlow}
        durationInFrames={SCENE_DURATIONS.dataFlow}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Outro"
        component={Outro}
        durationInFrames={SCENE_DURATIONS.outro}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
