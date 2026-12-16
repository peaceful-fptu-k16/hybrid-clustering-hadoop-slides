import React from 'react';
import { Composition } from 'remotion';
import { CoverHadoopHero25D } from './compositions/CoverHadoopHero25D';
import { BigDataBottleneck25D } from './compositions/BigDataBottleneck25D';
import { KMeansConvergence25D } from './compositions/KMeansConvergence25D';
import { DendrogramTree25D } from './compositions/DendrogramTree25D';
import { NCDCByteScanner25D } from './compositions/NCDCByteScanner25D';
import { MapReduceFlow25D } from './compositions/MapReduceFlow25D';
import { HybridPipeline25D } from './compositions/HybridPipeline25D';
import { MonthUnionHashMap25D } from './compositions/MonthUnionHashMap25D';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CoverHadoopHero25D"
        component={CoverHadoopHero25D}
        durationInFrames={240}
        fps={30}
        width={640}
        height={640}
      />
      <Composition
        id="BigDataBottleneck25D"
        component={BigDataBottleneck25D}
        durationInFrames={240}
        fps={30}
        width={1180}
        height={335}
      />
      <Composition
        id="KMeansConvergence25D"
        component={KMeansConvergence25D}
        durationInFrames={240}
        fps={30}
        width={640}
        height={410}
      />
      <Composition
        id="DendrogramTree25D"
        component={DendrogramTree25D}
        durationInFrames={240}
        fps={30}
        width={640}
        height={410}
      />
      <Composition
        id="NCDCByteScanner25D"
        component={NCDCByteScanner25D}
        durationInFrames={270}
        fps={30}
        width={1180}
        height={320}
      />
      <Composition
        id="MapReduceFlow25D"
        component={MapReduceFlow25D}
        durationInFrames={270}
        fps={30}
        width={1180}
        height={350}
      />
      <Composition
        id="HybridPipeline25D"
        component={HybridPipeline25D}
        durationInFrames={270}
        fps={30}
        width={1180}
        height={355}
      />
      <Composition
        id="MonthUnionHashMap25D"
        component={MonthUnionHashMap25D}
        durationInFrames={300}
        fps={30}
        width={1180}
        height={335}
      />
    </>
  );
};
