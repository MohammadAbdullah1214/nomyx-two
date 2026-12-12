"use client";

import AnimatedAction from "@/app/components/shared/AnimatedAction";

export default function ScorecardDownload() {
  return (
    <>
      <AnimatedAction
        text="Download Evaluation Scorecard"
        tone="outline-white"
        dataNxForm="7"
        dataCta="three-model-scorecard"
      />
      <AnimatedAction
        text="Download Capital Velocity Worksheet"
        tone="outline-white"
        dataNxForm="8"
        dataCta="three-model-velocity-worksheet"
      />
    </>
  );
}
