export type AgentInput = {
  topic: string;
  audience: string;
  tone: string;
  goal: string;
  duration: number;
};

export type ScriptBeat = {
  time: string;
  dialogue: string;
  visual: string;
  retentionMove: string;
};

export type AutomationTask = {
  label: string;
  description: string;
  owner: "Creator" | "Editor" | "Automation";
};

export type AgentOutput = {
  viralityScore: number;
  viralityRationale: string[];
  hook: string;
  titleOptions: string[];
  description: string;
  hashtags: string[];
  energyProfile: string[];
  script: ScriptBeat[];
  callToAction: string;
  soundtrackCue: string;
  transitions: string[];
  bRollPrompts: string[];
  editingNotes: string[];
  automationPipeline: AutomationTask[];
  postingPlaybook: string[];
  retentionDevices: string[];
  trendAngles: string[];
};

const hookTemplates = [
  "Stop scrolling! {topic} is about to flip your {audience} mindset.",
  "{audienceTitle}, you’re missing THIS {seconds}-second hack about {topic}.",
  "Everyone’s doing {badHabit} with {topic}—here’s the viral fix.",
  "When I tried this {topic} trick, the results were {superlative}.",
  "If you only remember one thing about {topic}, let it be this.",
  "This {format} changed my entire approach to {topic}.",
];

const ctaLibrary = [
  "Drop a 🔥 if you're stealing this for your next Short.",
  "Comment “YES” and I'll DM you the full template.",
  "Subscribe so you catch the breakdown before the trend peaks.",
  "Share this with a friend who's sleeping on {topic}.",
  "Save this play before YouTube patches the algorithm.",
];

const soundtrackIdeas = [
  "High-tempo trap beat at 150 BPM to match rapid cut cadence.",
  "TikTok trending synthwave loop—punch in on the downbeat.",
  "Use a viral CapCut audio: riser + hard drop at second 4.",
  "Upbeat funk groove layered with glitch hits every 1.5 seconds.",
];

const retentionMoves = [
  "Flash the 'wait for it' text overlay.",
  "Insert a micro challenge with on-screen timer.",
  "Promise the reveal after a quick list countdown.",
  "Use a jump cut into an unexpected angle.",
  "Slide in a meme sticker reacting to the claim.",
];

const editingNotesLibrary = [
  "Smash zoom into the hook on frame 12 for pattern interrupt.",
  "Layer kinetic typography for the keyword and drop opacity after 0.7s.",
  "Add glitch wipe leading into the proof shot.",
  "Use J-cut to bleed the reaction audio into the hook.",
  "Overlay retention graph animation synced with beat markers.",
];

const trendAngleIdeas = [
  "Position as a counter-narrative to the mainstream take.",
  "Bundle into a 3-part series and tease part two in the CTA.",
  "Piggyback on a celebrity mention trending this week.",
  "Blend education with shock-value using a visual reveal.",
  "Tie it to a current news spike or cultural moment.",
];

const postingPlays = [
  "Upload between 5-6 PM local time when Shorts velocity spikes.",
  "Pin a comment with a cliffhanger that links to your long-form video.",
  "Reply to the first 10 comments within 15 minutes to juice engagement.",
  "Add chapters in description even for Shorts—YouTube is experimenting.",
  "Cross-post to IG Reels with native text but keep hook identical.",
];

const automationBacklog: AutomationTask[] = [
  {
    label: "Title Split Test",
    description: "Use TubeBuddy to spin up A/B testing for top two hooks.",
    owner: "Automation",
  },
  {
    label: "Caption Burn-in",
    description: "Auto-generate captions in Descript with bold keywords.",
    owner: "Automation",
  },
  {
    label: "Thumbnail Remix",
    description: "Generate three AI thumbnails emphasising facial emotion.",
    owner: "Editor",
  },
  {
    label: "Comment Trigger",
    description: "Schedule a pinned question that restates the core promise.",
    owner: "Creator",
  },
];

const formatSynonyms = [
  "Short",
  "vertical video",
  "60-second story",
  "micro doc",
  "fast-take reel",
];

const badHabits = [
  "burying the lede",
  "showing the result too late",
  "speaking without captions",
  "filling the frame with dead space",
  "waiting 5 seconds to mention the hook",
];

const superlatives = ["insane", "ridiculous", "unexpected", "wild", "mind-blowing"];

const energyPatterns = [
  "Hook spike → proof burst → payoff wave",
  "Rolling crescendo with micro pattern interrupts every 2s",
  "Heartbeat pacing: 2 quick hits, 1 breath, repeat",
  "Story ramp: exposition, tension, release, CTA sprint",
];

function pick<T>(items: T[], random: () => number): T {
  const index = Math.floor(random() * items.length);
  return items[index];
}

function seededRandom(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) {
    h = Math.imul(31, h) + seed.charCodeAt(i);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function capitaliseAudience(audience: string): string {
  const cleaned = audience.trim();
  if (!cleaned) return "Creator";
  return cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function synthesizeHook(
  input: AgentInput,
  random: () => number,
): string {
  const seconds = `${input.duration}`.padStart(2, "0");
  const audienceTitle = capitaliseAudience(input.audience || "Creator");
  const template = pick(hookTemplates, random);
  return template
    .replace("{topic}", input.topic)
    .replace("{audience}", input.audience || "creator")
    .replace("{audienceTitle}", audienceTitle)
    .replace("{seconds}", seconds)
    .replace("{badHabit}", pick(badHabits, random))
    .replace("{format}", pick(formatSynonyms, random))
    .replace("{superlative}", pick(superlatives, random));
}

function craftScript(input: AgentInput, random: () => number): ScriptBeat[] {
  const beats = [
    {
      label: "Hook Hit",
      offset: 0,
      length: 3,
    },
    {
      label: "Proof Snapshot",
      offset: 3,
      length: 4,
    },
    {
      label: "Breakdown Stack",
      offset: 7,
      length: 5,
    },
    {
      label: "Reveal",
      offset: 12,
      length: Math.max(2, Math.floor(input.duration * 0.2)),
    },
    {
      label: "CTA Surge",
      offset: input.duration - 3,
      length: 3,
    },
  ];

  return beats.map((beat, index) => {
    const start = Math.min(beat.offset, Math.max(0, input.duration - beat.length));
    const end = Math.min(input.duration, start + beat.length);
    const time = `${start}s - ${end}s`;
    const retentionMove = pick(retentionMoves, random);

    const dialogueSnippets = [
      `⚡ ${input.topic} in ${input.duration} seconds.`,
      `Proof: show ${input.goal || "outcome"} on-screen.`,
      `Mini breakdown: ${input.tone} tone with punchy captions.`,
      `Reveal the twist that ${input.audience || "creators"} miss.`,
      `Ask for engagement using the CTA.`,
    ];

    const visualSnippets = [
      "Start on close-up with kinetic text overlay.",
      "Cut to screen recording with shared data proof.",
      "Overlay three-step checklist with bold numbers.",
      "Snap zoom to reaction shot with emoji burst.",
      "End with CTA slide and motion blur exit.",
    ];

    return {
      time,
      dialogue: dialogueSnippets[index] ?? dialogueSnippets.at(-1)!,
      visual: visualSnippets[index] ?? visualSnippets.at(-1)!,
      retentionMove,
    };
  });
}

function calculateViralityScore(input: AgentInput, random: () => number): number {
  const base = 78 + Math.min(12, input.duration / 5);
  const toneBonus = input.tone.toLowerCase().includes("high") ? 4 : 0;
  const goalBonus = input.goal.toLowerCase().includes("viral") ? 3 : 2;
  const variability = Math.floor(random() * 10);
  return Math.min(100, Math.round(base + toneBonus + goalBonus + variability));
}

function craftDescription(output: {
  hook: string;
  audience: string;
  goal: string;
  callToAction: string;
  hashtags: string[];
  topic: string;
}) {
  return [
    output.hook,
    "",
    `Goal: ${output.goal}`,
    `CTA: ${output.callToAction}`,
    "",
    `Hashtags: ${output.hashtags.map((tag) => `#${tag}`).join(" ")}`,
  ].join("\n");
}

function generateHashtags(input: AgentInput, random: () => number): string[] {
  const baseTags = [
    "shorts",
    "youtubeShorts",
    "viralVideo",
    input.topic.replace(/\s+/g, ""),
    `${input.tone.replace(/\s+/g, "")}Vibes`,
  ];
  const extraTags = ["contentCreator", "algorithmHacks", "fastTips", "hookFormula"];
  return Array.from(
    new Set([
      ...baseTags.map((tag) => tag.toLowerCase()),
      pick(extraTags, random),
      pick(extraTags, random),
    ]),
  );
}

function generateTitles(input: AgentInput, random: () => number): string[] {
  const formulas = [
    `I tried the ${input.topic} play every ${Math.max(1, Math.floor(input.duration / 5))} hours`,
    `${Math.floor(random() * 48) + 12} hours later: ${input.goal}`,
    `This ${input.tone} secret gets ${input.audience} to stop scrolling`,
    `Proof that ${input.topic} beats the algorithm`,
    `Copy this ${input.duration}-sec ${input.topic} system`,
  ];
  return formulas.map((title) => title.trim());
}

export function generateAgentPlan(input: AgentInput): AgentOutput {
  const seed = `${input.topic}-${input.audience}-${input.tone}-${input.goal}-${input.duration}-${Date.now()}`;
  const random = seededRandom(seed);

  const hook = synthesizeHook(input, random);
  const script = craftScript(input, random);
  const hashtags = generateHashtags(input, random);
  const callToAction = pick(ctaLibrary, random).replace("{topic}", input.topic);

  const viralityScore = calculateViralityScore(input, random);
  const viralityRationale = [
    "Hook tension peaks within the first 2.5 seconds.",
    "Visual proof arrives before second 6 to satisfy the curiosity gap.",
    "CTA lands while dopamine is still spiking from the reveal.",
  ];

  const soundtrackCue = pick(soundtrackIdeas, random);
  const transitions = Array.from({ length: 3 }, () => pick(retentionMoves, random));
  const bRollPrompts = [
    `Slow pan over ${input.topic} workflow desk setup.`,
    `Over-the-shoulder shot showing analytics spike.`,
    `Macro detail of tool or product that delivers the promise.`,
  ];
  const editingNotes = Array.from({ length: 3 }, () => pick(editingNotesLibrary, random));
  const automationPipeline = automationBacklog.slice(0, 4);
  const postingPlaybook = postingPlays;
  const retentionDevices = Array.from({ length: 3 }, () => pick(retentionMoves, random));
  const trendAngles = Array.from({ length: 3 }, () => pick(trendAngleIdeas, random));
  const energyProfile = Array.from({ length: 2 }, () => pick(energyPatterns, random));

  const description = craftDescription({
    hook,
    audience: input.audience,
    goal: input.goal,
    callToAction,
    hashtags,
    topic: input.topic,
  });

  return {
    viralityScore,
    viralityRationale,
    hook,
    titleOptions: generateTitles(input, random),
    description,
    hashtags,
    energyProfile,
    script,
    callToAction,
    soundtrackCue,
    transitions,
    bRollPrompts,
    editingNotes,
    automationPipeline,
    postingPlaybook,
    retentionDevices,
    trendAngles,
  };
}
