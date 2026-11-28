"use client";

import { Stage } from "@/components/motion/Stage";
import type { MockKind } from "@/lib/content/modules";
import { AssessmentsScene, InterviewsScene, JobFormsScene, ResumeAnalyserScene, ResumeEditorScene } from "./ModuleScenes";
import { MessagingScene } from "./MessagingScene";
import { TalentPoolScene } from "./TalentPoolScene";
import { StepThree } from "./HowScenes";

const map: Record<MockKind, { Scene: () => React.JSX.Element; w: number; h: number }> = {
  interviews: { Scene: InterviewsScene, w: 1440, h: 900 },
  assessments: { Scene: AssessmentsScene, w: 1440, h: 900 },
  "job-forms": { Scene: JobFormsScene, w: 1440, h: 900 },
  "resume-analyzer": { Scene: ResumeAnalyserScene, w: 1440, h: 900 },
  "resume-editor": { Scene: ResumeEditorScene, w: 1440, h: 900 },
  "talent-pool": { Scene: TalentPoolScene, w: 1440, h: 900 },
  whatsapp: { Scene: MessagingScene, w: 1000, h: 680 },
  "hiring-flow": { Scene: StepThree, w: 800, h: 600 },
};

/** The animated product tour for a module page (same scenes as the homepage). */
export function ProductScene({ kind, label, description }: { kind: MockKind; label: string; description: string }) {
  const { Scene, w, h } = map[kind];
  return (
    <Stage width={w} height={h} label={label} description={description}>
      <Scene />
    </Stage>
  );
}
