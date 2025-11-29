"use client";

import React, { useMemo, useState } from "react";

type PromptSettings = {
  durationSeconds: number;
  location: string;
  includeCinematic: boolean;
  includeClean: boolean;
  include4K: boolean;
};

const PRESET_PROMPT = `A high-quality cinematic 30-second scene set in a wide green farm in rural Bihar. The Incredible Hulk, looking strong and massive, but funny and friendly, walks through the field with a mischievous monkey sitting on his shoulder. The monkey keeps chattering in a Bhojpuri tone while Hulk also speaks Bhojpuri in a deep, funny voice. They both start joking and reacting to the village environment. The monkey suddenly jumps into the crop and pulls out a small tool, showing Hulk how to plough the field. Hulk tries to help but accidentally shakes the ground, creating a humorous moment. Soft golden sunlight, dust in the air, realistic textures, smooth camera movement, natural sound design, family-friendly humor, clean language, cinematic color grading, UHD 4K, 24fps.`;

export default function HomePage() {
  const [settings, setSettings] = useState<PromptSettings>({
    durationSeconds: 30,
    location: "a wide green farm in rural Bihar",
    includeCinematic: true,
    includeClean: true,
    include4K: true,
  });

  const [prompt, setPrompt] = useState<string>(PRESET_PROMPT);
  const [copied, setCopied] = useState<boolean>(false);

  const generatedPrompt = useMemo(() => {
    const parts: string[] = [];
    parts.push(
      `A high-quality ${settings.durationSeconds}-second scene set in ${settings.location}. The Incredible Hulk, looking strong and massive, but funny and friendly, walks through the field with a mischievous monkey sitting on his shoulder.`
    );
    parts.push(
      `The monkey keeps chattering in a Bhojpuri tone while Hulk also speaks Bhojpuri in a deep, funny voice. They both start joking and reacting to the village environment.`
    );
    parts.push(
      `The monkey suddenly jumps into the crop and pulls out a small tool, showing Hulk how to plough the field. Hulk tries to help but accidentally shakes the ground, creating a humorous moment.`
    );

    const visuals: string[] = [
      "Soft golden sunlight",
      "dust in the air",
      "realistic textures",
      "smooth camera movement",
    ];
    if (settings.includeCinematic) visuals.push("cinematic color grading");
    if (settings.include4K) visuals.push("UHD 4K, 24fps");
    if (settings.includeClean) visuals.push("family-friendly humor", "clean language");

    parts.push(visuals.join(", ") + ".");

    return parts.join(" ");
  }, [settings]);

  function resetToPreset() {
    setPrompt(PRESET_PROMPT);
    setSettings({
      durationSeconds: 30,
      location: "a wide green farm in rural Bihar",
      includeCinematic: true,
      includeClean: true,
      include4K: true,
    });
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function downloadAsTxt() {
    const blob = new Blob([prompt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bhojpuri-hulk-monkey-prompt.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function sharePrompt() {
    if ((navigator as any).share) {
      try {
        await (navigator as any).share({
          title: "Bhojpuri Hulk ? Monkey Prompt",
          text: prompt,
        });
      } catch {}
    } else {
      await copyToClipboard();
    }
  }

  return (
    <main className="container-xl py-10">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Bhojpuri Video Prompt ? <span className="text-primary">Hulk ? Monkey</span>
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Copy-ready, cinematic and clean. Tweak settings or use the preset.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-5">
        <div className="md:col-span-3 card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Prompt</h2>
            <div className="flex items-center gap-2">
              <button className="btn btn-secondary" onClick={resetToPreset}>Preset</button>
              <button className="btn btn-secondary" onClick={() => setPrompt(generatedPrompt)}>Generate</button>
              <button className="btn btn-primary" onClick={copyToClipboard}>{copied ? "Copied" : "Copy"}</button>
            </div>
          </div>
          <textarea
            className="textarea h-64"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <div className="mt-3 flex items-center gap-2">
            <button className="btn btn-secondary" onClick={downloadAsTxt}>Download .txt</button>
            <button className="btn btn-secondary" onClick={sharePrompt}>Share</button>
          </div>
        </div>

        <div className="md:col-span-2 card space-y-5">
          <h2 className="text-lg font-semibold">Settings</h2>

          <div>
            <label className="label">Duration (seconds)</label>
            <input
              type="range"
              min={5}
              max={120}
              value={settings.durationSeconds}
              onChange={(e) => setSettings(s => ({ ...s, durationSeconds: Number(e.target.value) }))}
              className="w-full"
            />
            <div className="helper">{settings.durationSeconds}s</div>
          </div>

          <div>
            <label className="label">Location</label>
            <input
              className="input"
              value={settings.location}
              onChange={(e) => setSettings(s => ({ ...s, location: e.target.value }))}
              placeholder="a wide green farm in rural Bihar"
            />
          </div>

          <div className="grid grid-cols-1 gap-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.includeCinematic}
                onChange={(e) => setSettings(s => ({ ...s, includeCinematic: e.target.checked }))}
              />
              <span>Cinematic color grading</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.includeClean}
                onChange={(e) => setSettings(s => ({ ...s, includeClean: e.target.checked }))}
              />
              <span>Clean / family-friendly</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.include4K}
                onChange={(e) => setSettings(s => ({ ...s, include4K: e.target.checked }))}
              />
              <span>UHD 4K, 24fps</span>
            </label>
          </div>

          <p className="helper">
            Tip: Paste the prompt into your favorite video generation tool (e.g. Runway, Pika, Luma, Krea). Keep dialog in Bhojpuri for authenticity.
          </p>
        </div>
      </section>

      <footer className="mt-10 text-xs text-gray-500 dark:text-gray-400">
        ? {new Date().getFullYear()} Bhojpuri Prompt Builder. No affiliation with Marvel.
      </footer>
    </main>
  );
}
