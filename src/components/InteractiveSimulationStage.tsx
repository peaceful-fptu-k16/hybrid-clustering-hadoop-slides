import React, { useEffect, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { RotateCcw } from 'lucide-react';

export interface SimStep {
  id: string;
  label: string;
  frame: number;
  summary: string;
  accentColor?: string;
}

interface InteractiveSimulationStageProps {
  component: React.ComponentType;
  durationInFrames: number;
  compositionWidth: number;
  compositionHeight: number;
  fps?: number;
  isPlaying: boolean;
  steps?: SimStep[];
  playerHeightClass?: string;
  loop?: boolean;
  hideControls?: boolean;
}

/**
 * Remotion simulation stage supporting either single-shot step walkthroughs
 * or clean continuous looping diagrams without bottom controls.
 */
export const InteractiveSimulationStage: React.FC<InteractiveSimulationStageProps> = ({
  component,
  durationInFrames,
  compositionWidth,
  compositionHeight,
  fps = 30,
  isPlaying,
  steps = [],
  playerHeightClass = 'h-[310px]',
  loop = false,
  hideControls = false,
}) => {
  const playerRef = useRef<PlayerRef>(null);
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || hideControls) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      setCurrentFrame(e.detail.frame);
    };

    player.addEventListener('frameupdate', onFrameUpdate);
    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
    };
  }, [hideControls]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const player = playerRef.current;
      if (!player) return;
      if (isPlaying) {
        player.play();
      } else {
        player.pause();
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [isPlaying]);

  let activeStepIndex = 0;
  for (let i = 0; i < steps.length; i++) {
    if (currentFrame >= steps[i].frame) {
      activeStepIndex = i;
    }
  }
  const activeStep = steps[activeStepIndex] ?? steps[0];

  const handleSelectStep = (step: SimStep) => {
    const player = playerRef.current;
    if (!player) return;
    player.pause();
    player.seekTo(step.frame);
    setCurrentFrame(step.frame);
  };

  const handleReplay = () => {
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(0);
    setCurrentFrame(0);
    player.play();
  };

  return (
    <div className="sim-stage-frame flex shrink-0 flex-col overflow-hidden p-2">
      {/* Remotion Player Viewport */}
      <div className={`${playerHeightClass} w-full overflow-hidden rounded-xl bg-white`}>
        <Player
          ref={playerRef}
          component={component}
          durationInFrames={durationInFrames}
          compositionWidth={compositionWidth}
          compositionHeight={compositionHeight}
          fps={fps}
          initiallyMuted
          loop={loop}
          moveToBeginningWhenEnded={loop}
          autoPlay={isPlaying}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Optional Step Walkthrough Control Bar */}
      {!hideControls && steps.length > 0 && (
        <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
            {steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              const accent = step.accentColor ?? '#0284C7';
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelectStep(step)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[10.5px] font-extrabold transition ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-300'
                      : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
                  }`}
                  style={isActive ? { borderBottom: `3px solid ${accent}` } : undefined}
                >
                  {step.label}
                </button>
              );
            })}
            {compositionWidth > 800 && activeStep?.summary && (
              <span className="hidden truncate pl-1.5 text-[11.5px] font-semibold text-slate-700 xl:inline">
                {activeStep.summary}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleReplay}
            title="Phát lại mô phỏng từ đầu (1 lần)"
            className="keycap-3d inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 border-b-slate-400 bg-white px-2.5 py-1 font-mono text-[10.5px] font-extrabold text-slate-800 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3 text-sky-600" />
            <span>Phát lại</span>
          </button>
        </div>
      )}
    </div>
  );
};
