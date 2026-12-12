"use client";

import AnimatedAction from "@/app/components/shared/AnimatedAction";

export default function ScorecardDownload({ text }: { text: string }) {
  return (
    <AnimatedAction
      text={text}
      tone="outline-white"
      dataNxForm="7"
      dataCta="securitize-scorecard"
    />
  );
}
