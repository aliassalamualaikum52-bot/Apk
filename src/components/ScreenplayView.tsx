import React, { useState } from 'react';
import { Volume2, Sparkles, Copy, Check, Quote, Flame } from 'lucide-react';
import { Scene } from '../types/screenplay';
import { filmAudio } from '../utils/audioSynth';

interface ScreenplayViewProps {
  scenes: Scene[];
  currentSceneId: number;
  onSelectScene: (sceneId: number) => void;
  onOpenAIDirector: (promptContext: string, currentDialogue?: string) => void;
}

export const ScreenplayView: React.FC<ScreenplayViewProps> = ({
  scenes,
  currentSceneId,
  onSelectScene,
  onOpenAIDirector,
}) => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSpeak = (speaker: string, text: string) => {
    filmAudio.speakBengali(`${speaker}: ${text}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Screenplay Header / Title Page Info */}
      <div className="text-center py-6 border-b border-zinc-800">
        <h2 className="text-2xl font-black text-zinc-100 tracking-tight mb-2">
          অনুশোচনা: এক ব্যর্থ প্রেমের গল্প
        </h2>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-4">
          মূল চিত্রনাট্য ও সংলাপ · সময়কাল: ৫ মিনিট (৩০০ সেকেন্ড) · ৫টি পূর্ণাঙ্গ দৃশ্য
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
          <span>লেখক ও পরিচালক: এআই স্টুডিও টিম</span>
          <span aria-hidden="true">·</span>
          <span>ফরম্যাট: সিনেমাটিক শর্ট ফিল্ম</span>
          <span aria-hidden="true">·</span>
          <span>ধারা: রোমান্টিক ড্রামা ও ট্র্যাজেডি</span>
        </div>
      </div>

      {/* Screenplay Scenes List */}
      <div className="space-y-10">
        {scenes.map((scene) => {
          const isCurrent = scene.id === currentSceneId;
          return (
            <div
              key={scene.id}
              className={`rounded-2xl border p-6 transition-all ${
                isCurrent
                  ? 'bg-zinc-900/90 border-amber-500/50 shadow-xl ring-1 ring-amber-500/20'
                  : 'bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              {/* Scene Slugline & Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-zinc-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">
                      {scene.title.split(':')[0]}
                    </span>
                    <span className="text-xs text-zinc-400">·</span>
                    <span className="text-xs text-zinc-400 font-mono">
                      {scene.timeRange} ({scene.durationSec} সেকেন্ড)
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100">
                    {scene.title.split(':')[1]?.trim() || scene.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">
                    {scene.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectScene(scene.id)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
                  >
                    টাইমলাইনে প্লে করুন
                  </button>
                  <button
                    onClick={() =>
                      onOpenAIDirector(
                        `দৃশ্য ${scene.id} (${scene.title}) এর সংলাপ ও স্ক্রিপ্ট নিয়ে সাহায্য চাই।`,
                        scene.dialogue.map((d) => `${d.speaker}: ${d.text}`).join('\n')
                      )
                    }
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>সংলাপ পলিশ করুন</span>
                  </button>
                </div>
              </div>

              {/* Action Description */}
              <div className="bg-zinc-950/50 border-l-2 border-amber-500/60 p-3.5 rounded-r-lg mb-6 text-sm text-zinc-300 leading-relaxed italic">
                {scene.summary}
              </div>

              {/* Climax Monologue Special Showcase if Scene 5 */}
              {scene.climaxMonologue && (
                <div className="mb-6 p-5 rounded-xl bg-gradient-to-br from-rose-950/40 via-amber-950/20 to-zinc-950 border border-rose-500/40 shadow-inner">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <Flame className="w-4 h-4 text-rose-400 animate-pulse" />
                    <span>ক্লাইম্যাক্স মনোলগ (তানিয়ার চূড়ান্ত অনুশোচনার অশ্রুসজল স্বীকারোক্তি)</span>
                  </div>
                  <p className="text-base sm:text-lg font-serif italic text-zinc-100 leading-relaxed mb-3">
                    "{scene.climaxMonologue}"
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-rose-900/30">
                    <span className="text-xs text-zinc-400">
                      ভয়েসওভার শৈলী: রুদ্ধশ্বাস কান্না, বৃষ্টির শব্দের সাথে বিলীন হওয়া স্বগতোক্তি
                    </span>
                    <button
                      onClick={() => handleSpeak('তানিয়া', scene.climaxMonologue!)}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 text-xs font-medium transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>মনোলগ শুনুন</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Dialogues Sequence */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  সংলাপ ও নির্দেশিকা (Screenplay Dialogue)
                </h4>

                {scene.dialogue.map((line, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-amber-300 text-sm">
                          {line.speaker}
                        </span>
                        <span className="text-zinc-400 italic">
                          ({line.emotion})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSpeak(line.speaker, line.text)}
                          className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors"
                          title="সংলাপ শুনুন"
                        >
                          <Volume2 className="w-3 h-3 text-amber-400" />
                          <span>শুনুন</span>
                        </button>
                        <button
                          onClick={() =>
                            handleCopyText(
                              `${line.speaker}: "${line.text}"`,
                              `${scene.id}-${dIdx}`
                            )
                          }
                          className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors"
                          title="কপি করুন"
                        >
                          {copiedIndex === `${scene.id}-${dIdx}` ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-zinc-100 leading-relaxed pl-2 border-l border-zinc-700/60">
                      "{line.text}"
                    </p>

                    <div className="mt-2 text-[11px] text-zinc-400 font-mono">
                      ভোকাল টোন: {line.audioTone}
                    </div>
                  </div>
                ))}
              </div>

              {/* BGM & Atmosphere Cue */}
              <div className="mt-5 pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
                <div>
                  <span className="font-semibold text-zinc-300">ব্যাকগ্রাউন্ড স্কোর:</span>{' '}
                  {scene.bgmScore.instrument} ({scene.bgmScore.mood})
                </div>
                <div className="font-mono text-amber-400/80">
                  {scene.bgmScore.tempo}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
