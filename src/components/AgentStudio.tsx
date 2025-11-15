"use client";

import { useMemo, useState } from "react";
import {
  generateAgentPlan,
  type AgentInput,
  type AgentOutput,
} from "@/lib/agent";

const defaultRequest: AgentInput = {
  topic: "AI-powered productivity systems",
  audience: "solo entrepreneurs",
  tone: "high-energy, punchy",
  goal: "earn 5k subscribers in 30 days",
  duration: 45,
};

type InputField = keyof AgentInput;

const fieldLabels: Record<InputField, string> = {
  topic: "What’s the core topic or promise?",
  audience: "Who are we talking to?",
  tone: "What’s the energy?",
  goal: "What outcome are we flexing?",
  duration: "Runtime (seconds)",
};

const helperCopy: Record<InputField, string> = {
  topic: "Keep it sharp. Think '30-day content sprint' or 'zero to $10K case study'.",
  audience: "Be specific (e.g. busy parents, crypto-curious teens, indie hackers).",
  tone: "Describe the vibe (e.g. cinematic, raw storytelling, meme-heavy).",
  goal: "Tie it to a bold proof or transformation they crave.",
  duration: "Shorts thrive between 25-55 seconds. Push longer if story-driven.",
};

function useAgent(initial: AgentInput) {
  const [input, setInput] = useState<AgentInput>(initial);
  const [result, setResult] = useState<AgentOutput | null>(() =>
    generateAgentPlan(initial),
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const updateField = (field: InputField, value: string | number) => {
    setInput((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const canGenerate = useMemo(
    () =>
      Boolean(input.topic.trim()) &&
      Boolean(input.audience.trim()) &&
      Boolean(input.tone.trim()) &&
      Boolean(input.goal.trim()),
    [input.topic, input.audience, input.tone, input.goal],
  );

  const triggerGeneration = () => {
    if (!canGenerate) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResult(generateAgentPlan(input));
      setIsGenerating(false);
    }, 320);
  };

  return { input, updateField, triggerGeneration, result, isGenerating, canGenerate };
}

const infoBadgeClass =
  "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-sm text-white shadow-sm backdrop-blur-md";

export function AgentStudio() {
  const { input, updateField, triggerGeneration, result, isGenerating, canGenerate } =
    useAgent(defaultRequest);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-indigo-950 to-zinc-900 text-zinc-100">
      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-16 md:px-12 lg:px-20">
        <div className="absolute inset-x-0 -top-24 flex justify-center">
          <div className="h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl" />
        </div>

        <header className="flex flex-col items-start gap-6">
          <span className={infoBadgeClass}>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Viral Shorts Agent — realtime blueprint generator
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Launch scroll-stopping YouTube Shorts in minutes.
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-zinc-300 md:text-xl">
            Feed the agent your promise and vibe. It returns hooks, scripts, retention
            loops, automation tasks, and posting ops tuned for Shorts velocity. No more
            guessing the next viral angle.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.7fr)]">
          <div className="space-y-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-indigo-900/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Brief the agent</h2>
              <span className="text-sm text-zinc-400">All fields required</span>
            </div>

            <div className="flex flex-col gap-6">
              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-200">
                  {fieldLabels.topic}
                </span>
                <p className="text-xs text-zinc-400">{helperCopy.topic}</p>
                <textarea
                  value={input.topic}
                  onChange={(event) => updateField("topic", event.target.value)}
                  rows={2}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-2 ring-transparent transition focus:border-indigo-400/70 focus:ring-indigo-400/40"
                  placeholder="Ex: AI content engine that repurposes podcasts into daily Shorts"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-200">
                  {fieldLabels.audience}
                </span>
                <p className="text-xs text-zinc-400">{helperCopy.audience}</p>
                <input
                  value={input.audience}
                  onChange={(event) => updateField("audience", event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-2 ring-transparent transition focus:border-indigo-400/70 focus:ring-indigo-400/40"
                  placeholder="Ex: time-starved YouTube creators"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-200">
                  {fieldLabels.tone}
                </span>
                <p className="text-xs text-zinc-400">{helperCopy.tone}</p>
                <input
                  value={input.tone}
                  onChange={(event) => updateField("tone", event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-2 ring-transparent transition focus:border-indigo-400/70 focus:ring-indigo-400/40"
                  placeholder="Ex: cinematic, high-energy storytelling"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-zinc-200">
                  {fieldLabels.goal}
                </span>
                <p className="text-xs text-zinc-400">{helperCopy.goal}</p>
                <input
                  value={input.goal}
                  onChange={(event) => updateField("goal", event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-2 ring-transparent transition focus:border-indigo-400/70 focus:ring-indigo-400/40"
                  placeholder="Ex: drive 10k leads to a waitlist"
                />
              </label>

              <label className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-200">
                    {fieldLabels.duration}
                  </span>
                  <span className="text-xs text-zinc-400">{helperCopy.duration}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
                  <input
                    type="range"
                    min={20}
                    max={60}
                    step={5}
                    value={input.duration}
                    onChange={(event) =>
                      updateField("duration", Number(event.target.value))
                    }
                    className="w-full accent-indigo-400"
                  />
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                    <span>Snappy (20s)</span>
                    <span className="rounded-full bg-white/10 px-2 py-1 text-xs font-medium text-white">
                      {input.duration}s
                    </span>
                    <span>Story-driven (60s)</span>
                  </div>
                </div>
              </label>
            </div>

            <button
              type="button"
              onClick={triggerGeneration}
              disabled={!canGenerate || isGenerating}
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-3xl bg-indigo-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-900/40"
            >
              <span className="relative z-10">
                {isGenerating ? "Synthesizing playbook…" : "Generate Viral Blueprint"}
              </span>
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-emerald-400 opacity-0 transition-opacity group-hover:opacity-40" />
            </button>
            <p className="text-xs text-zinc-500">
              Outputs refresh on every run. Feed the agent variations to stack testable
              hooks.
            </p>
          </div>

          <div className="space-y-10">
            {result ? (
              <>
                <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-sky-900/10 backdrop-blur-xl">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-wider text-indigo-300">
                        Viral readiness score
                      </p>
                      <h3 className="mt-2 text-4xl font-semibold text-white">
                        {result.viralityScore}/100
                      </h3>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-100">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      Shorts optimized
                    </div>
                  </div>
                  <ul className="mt-6 grid gap-3 text-sm text-indigo-100 md:grid-cols-3">
                    {result.viralityRationale.map((item) => (
                      <li
                        key={item}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-fuchsia-300">
                      Hook Formula
                    </h3>
                    <p className="mt-3 text-lg font-medium text-white">{result.hook}</p>
                    <div className="mt-4 space-y-2">
                      <h4 className="text-sm font-semibold text-zinc-200">Titles to split-test</h4>
                      <ul className="space-y-2 text-sm text-zinc-300">
                        {result.titleOptions.map((title) => (
                          <li
                            key={title}
                            className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
                      Performance Levers
                    </h3>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                        Energy Arc
                      </h4>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-300">
                        {result.energyProfile.map((pattern) => (
                          <li
                            key={pattern}
                            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {pattern}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                        Algorithmic Plays
                      </h4>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-300">
                        {result.trendAngles.map((angle) => (
                          <li
                            key={angle}
                            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {angle}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-sky-300">
                      Beat-by-beat timeline
                    </h3>
                    <p className="text-sm text-zinc-400">
                      Plug this into your editor storyboard or teleprompter.
                    </p>
                  </div>
                  <div className="space-y-4">
                    {result.script.map((beat) => (
                      <div
                        key={beat.time}
                        className="grid gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 md:grid-cols-[140px_1fr]"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="text-xs uppercase tracking-wide text-indigo-300">
                            {beat.time}
                          </span>
                          <span className="text-xs font-semibold text-zinc-200">
                            {beat.retentionMove}
                          </span>
                        </div>
                        <div className="space-y-2 text-sm text-zinc-200">
                          <p className="font-medium text-white">{beat.dialogue}</p>
                          <p className="text-xs text-zinc-400">{beat.visual}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">
                      Narrative Assets
                    </h3>
                    <div className="space-y-3 text-sm text-zinc-200">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-200">
                          CTA
                        </span>
                        <p className="mt-1 rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-zinc-100">
                          {result.callToAction}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-200">
                          Soundtrack cue
                        </span>
                        <p className="mt-1 rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-zinc-100">
                          {result.soundtrackCue}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-200">
                          Retention devices
                        </span>
                        <ul className="mt-2 space-y-2">
                          {result.retentionDevices.map((move) => (
                            <li
                              key={move}
                              className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-zinc-100"
                            >
                              {move}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
                      Editor Toolkit
                    </h3>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-zinc-300">
                        B-roll prompts
                      </span>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-100">
                        {result.bRollPrompts.map((prompt) => (
                          <li
                            key={prompt}
                            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {prompt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-zinc-300">
                        Editing notes
                      </span>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-100">
                        {result.editingNotes.map((note) => (
                          <li
                            key={note}
                            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-zinc-300">
                        Transition cues
                      </span>
                      <ul className="mt-2 space-y-2 text-sm text-zinc-100">
                        {result.transitions.map((transition) => (
                          <li
                            key={transition}
                            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2"
                          >
                            {transition}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-300">
                      Automation pipeline
                    </h3>
                    <ul className="space-y-3 text-sm text-zinc-100">
                      {result.automationPipeline.map((task) => (
                        <li
                          key={task.label}
                          className="rounded-2xl border border-white/10 bg-black/30 px-3 py-3"
                        >
                          <div className="flex items-center justify-between text-xs uppercase tracking-wide text-zinc-400">
                            <span>{task.owner}</span>
                            <span>{task.label}</span>
                          </div>
                          <p className="mt-1 text-sm text-zinc-100">{task.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-sky-300">
                      Distribution playbook
                    </h3>
                    <ul className="space-y-2 text-sm text-zinc-100">
                      {result.postingPlaybook.map((tip) => (
                        <li
                          key={tip}
                          className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2"
                        >
                          {tip}
                        </li>
                      ))}
                    </ul>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-zinc-300">
                        Hashtags & description
                      </span>
                      <div className="mt-2 space-y-2 text-sm text-zinc-100">
                        <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                          {result.hashtags.map((tag) => `#${tag}`).join("  ")}
                        </div>
                        <pre className="max-h-40 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-xs text-zinc-200">
                          {result.description}
                        </pre>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <div className="flex h-full min-h-[520px] items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/5 p-10 text-center text-zinc-400">
                Input a brief to spin up your first viral blueprint.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
