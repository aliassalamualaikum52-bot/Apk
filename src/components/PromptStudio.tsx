import React, { useState } from 'react';
import { Copy, Check, Sparkles, Filter, Download, ExternalLink, Video } from 'lucide-react';
import { Scene } from '../types/screenplay';

interface PromptStudioProps {
  scenes: Scene[];
  onOpenAIDirector: (promptContext: string) => void;
}

export const PromptStudio: React.FC<PromptStudioProps> = ({
  scenes,
  onOpenAIDirector,
}) => {
  const [selectedTool, setSelectedTool] = useState<'runway' | 'kling' | 'midjourney'>('runway');
  const [selectedSceneFilter, setSelectedSceneFilter] = useState<number | 'all'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredScenes =
    selectedSceneFilter === 'all'
      ? scenes
      : scenes.filter((s) => s.id === selectedSceneFilter);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyAllForScene = (scene: Scene) => {
    const allPrompts = scene.shots
      .map(
        (shot) =>
          `// Shot ${shot.shotNumber} (${shot.shotType}) [${shot.timeStart}s-${shot.timeEnd}s]:\n` +
          (selectedTool === 'runway'
            ? shot.runwayPrompt
            : selectedTool === 'kling'
            ? shot.klingPrompt
            : shot.midjourneyPrompt)
      )
      .join('\n\n');

    handleCopy(allPrompts, `scene-${scene.id}`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header & Tool Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Video className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-zinc-100">
              এআই ভিডিও প্রম্পট স্টুডিও
            </h2>
          </div>
          <p className="text-xs text-zinc-400">
            ৫ মিনিটের শর্ট ফিল্মের প্রতিটি শটের জন্য অপ্টিমাইজড সিনেমাটিক প্রম্পট। সরাসরি Runway, Kling অথবা Midjourney-তে পেস্ট করুন।
          </p>
        </div>

        {/* Tool Selector Tabs */}
        <div className="flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-lg">
          <button
            onClick={() => setSelectedTool('runway')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedTool === 'runway'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Runway Gen-3 / Sora
          </button>
          <button
            onClick={() => setSelectedTool('kling')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedTool === 'kling'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Kling AI 1.5
          </button>
          <button
            onClick={() => setSelectedTool('midjourney')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              selectedTool === 'midjourney'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Midjourney v6
          </button>
        </div>
      </div>

      {/* Filter by Scene */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-zinc-400 flex items-center gap-1 font-semibold pl-1">
          <Filter className="w-3.5 h-3.5" /> দৃশ্য ফিল্টার:
        </span>
        <button
          onClick={() => setSelectedSceneFilter('all')}
          className={`px-3 py-1 rounded-md transition-colors ${
            selectedSceneFilter === 'all'
              ? 'bg-zinc-800 text-amber-400 font-bold border border-zinc-700'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          সকল ৫টি দৃশ্য (১৫টি শট)
        </button>
        {scenes.map((scene) => (
          <button
            key={scene.id}
            onClick={() => setSelectedSceneFilter(scene.id)}
            className={`px-3 py-1 rounded-md whitespace-nowrap transition-colors ${
              selectedSceneFilter === scene.id
                ? 'bg-zinc-800 text-amber-400 font-bold border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            দৃশ্য {scene.id}: {scene.title.split(':')[1]?.trim() || scene.title}
          </button>
        ))}
      </div>

      {/* Prompts Cards */}
      <div className="space-y-6">
        {filteredScenes.map((scene) => (
          <div
            key={scene.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4"
          >
            {/* Scene Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {scene.title.split(':')[0]}
                  </span>
                  <span className="text-xs text-zinc-400">·</span>
                  <span className="text-xs text-zinc-400 font-mono">
                    {scene.timeRange}
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-100">
                  {scene.title.split(':')[1]?.trim() || scene.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyAllForScene(scene)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
                >
                  {copiedKey === `scene-${scene.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">সব শট কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>এই দৃশ্যের সব প্রম্পট কপি</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() =>
                    onOpenAIDirector(
                      `দৃশ্য ${scene.id} এর জন্য নতুন ও আরও আকর্ষণীয় সিনেমাটিক ভিডিও প্রম্পট জেনারেট করুন।`
                    )
                  }
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>কাস্টম প্রম্পট</span>
                </button>
              </div>
            </div>

            {/* Shots List */}
            <div className="grid grid-cols-1 gap-3">
              {scene.shots.map((shot) => {
                const promptText =
                  selectedTool === 'runway'
                    ? shot.runwayPrompt
                    : selectedTool === 'kling'
                    ? shot.klingPrompt
                    : shot.midjourneyPrompt;

                const copyKey = `shot-${shot.id}-${selectedTool}`;

                return (
                  <div
                    key={shot.id}
                    className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <div className="flex items-center gap-2 font-mono">
                        <span className="font-bold text-amber-400">
                          শট #{shot.shotNumber}
                        </span>
                        <span className="text-zinc-400">·</span>
                        <span className="text-zinc-300 font-semibold">
                          {shot.shotType}
                        </span>
                        <span className="text-zinc-400 hidden sm:inline">
                          ({shot.timeStart}s - {shot.timeEnd}s)
                        </span>
                      </div>

                      <button
                        onClick={() => handleCopy(promptText, copyKey)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs transition-colors"
                      >
                        {copiedKey === copyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>কপি করুন</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-zinc-400 mb-2 font-sans">
                      <strong className="text-zinc-300">ভিজ্যুয়াল বর্ণনা:</strong> {shot.visualDescription}
                    </p>

                    <div className="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800 font-mono text-xs text-zinc-200 leading-relaxed break-words select-all">
                      {promptText}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
