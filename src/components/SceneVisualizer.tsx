import React, { useState } from 'react';
import { Camera, Volume2, Copy, Check, Sparkles, MapPin, Sun, HeartCrack, Flame, Compass } from 'lucide-react';
import { Scene, Shot } from '../types/screenplay';
import { filmAudio } from '../utils/audioSynth';

interface SceneVisualizerProps {
  currentScene: Scene;
  currentTime: number;
  onOpenAIDirector: (promptContext?: string) => void;
}

export const SceneVisualizer: React.FC<SceneVisualizerProps> = ({
  currentScene,
  currentTime,
  onOpenAIDirector,
}) => {
  const [copiedShotId, setCopiedShotId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Determine active shot based on currentTime within the currentScene
  const activeShot: Shot =
    currentScene.shots.find(
      (s) => currentTime >= s.timeStart && currentTime <= s.timeEnd
    ) || currentScene.shots[0];

  const handleCopyPrompt = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedShotId(id);
    setTimeout(() => setCopiedShotId(null), 2500);
  };

  const handleSpeakDialogue = (text: string) => {
    setIsSpeaking(true);
    filmAudio.speakBengali(text, () => {
      setIsSpeaking(false);
    });
  };

  // Atmospheric background styles based on scene ambience
  const getAtmosphereBg = () => {
    switch (currentScene.bgmScore.ambience) {
      case 'rain':
        return 'from-slate-950 via-cyan-950/40 to-zinc-950 border-cyan-900/30';
      case 'cafe':
        return 'from-zinc-950 via-amber-950/30 to-zinc-950 border-amber-900/30';
      case 'club':
        return 'from-zinc-950 via-rose-950/40 to-zinc-950 border-rose-900/30';
      case 'wedding':
        return 'from-zinc-950 via-amber-950/40 to-stone-950 border-amber-500/40';
      case 'rain_intense':
        return 'from-zinc-950 via-blue-950/50 to-zinc-950 border-blue-900/40';
      default:
        return 'from-zinc-900 to-zinc-950 border-zinc-800';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Cinematic 16:9 Viewport & Shot Monitor (7 Cols) */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        {/* The 16:9 Monitor Frame */}
        <div
          className={`relative aspect-video rounded-xl border overflow-hidden bg-gradient-to-b ${getAtmosphereBg()} flex flex-col justify-between p-4 shadow-2xl`}
        >
          {/* Subtle Ambient Particle/Effect overlay */}
          {(currentScene.bgmScore.ambience === 'rain' ||
            currentScene.bgmScore.ambience === 'rain_intense') && (
            <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] animate-pulse" />
          )}

          {currentScene.bgmScore.ambience === 'wedding' && (
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#fbbf24_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
          )}

          {/* Top HUD: Shot Metadata */}
          <div className="relative z-10 flex items-center justify-between text-xs text-zinc-300">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-700/60 font-mono text-amber-400">
                <Camera className="w-3.5 h-3.5" />
                শট #{activeShot.shotNumber} · {activeShot.shotType}
              </span>
              <span className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-zinc-700/60 font-mono text-[11px] text-zinc-400 hidden sm:inline">
                {activeShot.timeStart}s - {activeShot.timeEnd}s
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-700/60 text-zinc-300">
                <Compass className="w-3 h-3 text-emerald-400" />
                {activeShot.cameraMovement.split(' ')[0]}
              </span>
            </div>
          </div>

          {/* Center Graphic Representation / Storyboard Mood */}
          <div className="relative z-10 my-auto text-center px-4 max-w-xl mx-auto">
            {/* Visual Icon / Theme Indicator */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-black/60 border border-zinc-700/70 mb-3 shadow-inner">
              {currentScene.id === 1 && <span className="text-2xl">🌧️</span>}
              {currentScene.id === 2 && <span className="text-2xl">🏎️</span>}
              {currentScene.id === 3 && <HeartCrack className="w-7 h-7 text-rose-500 animate-pulse" />}
              {currentScene.id === 4 && <span className="text-2xl">👑</span>}
              {currentScene.id === 5 && <Flame className="w-7 h-7 text-amber-400 animate-bounce" />}
            </div>

            <h4 className="text-base sm:text-lg font-bold text-zinc-100 mb-1 drop-shadow-md">
              {activeShot.visualDescription}
            </h4>

            <p className="text-xs text-zinc-400 font-mono">
              ক্যামেরা নির্দেশনা: {activeShot.cameraMovement}
            </p>
          </div>

          {/* Bottom HUD: Teleprompter Dialogue Banner */}
          <div className="relative z-10 bg-black/70 backdrop-blur-md border border-zinc-700/50 rounded-lg p-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span className="font-semibold text-amber-300">
                  {currentScene.dialogue[0]?.speaker || 'চরিত্র'}:
                </span>
                <span className="italic text-zinc-400 text-[11px]">
                  ({currentScene.dialogue[0]?.emotion})
                </span>
              </div>
              <button
                onClick={() =>
                  handleSpeakDialogue(
                    `${currentScene.dialogue[0]?.speaker}: ${currentScene.dialogue[0]?.text}`
                  )
                }
                disabled={isSpeaking}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] transition-colors"
                title="সংলাপ বাংলায় শুনুন"
              >
                <Volume2 className="w-3 h-3 text-amber-400" />
                <span>{isSpeaking ? 'বলা হচ্ছে...' : 'শুনুন'}</span>
              </button>
            </div>
            <p className="text-sm font-medium text-zinc-100 leading-relaxed">
              "{currentScene.dialogue[0]?.text}"
            </p>
          </div>
        </div>

        {/* Shot Selection Tabs for Active Scene */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {currentScene.shots.map((shot) => {
            const isSelected = shot.id === activeShot.id;
            return (
              <div
                key={shot.id}
                className={`flex-1 min-w-[140px] p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-zinc-800/90 border-amber-500/60 shadow-md'
                    : 'bg-zinc-900/60 border-zinc-800 hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-zinc-200">
                    শট #{shot.shotNumber}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    {shot.timeStart}-{shot.timeEnd}s
                  </span>
                </div>
                <p className="text-xs text-zinc-400 line-clamp-1">
                  {shot.shotType}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Director Details & AI Video Prompt Box (5 Cols) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Scene Specs Card */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 shadow-sm">
          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
            দৃশ্য স্পেসিফিকেশন ও সেটিং
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2 text-zinc-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-zinc-200">লোকেশন:</strong> {currentScene.location}
              </span>
            </div>

            <div className="flex items-start gap-2 text-zinc-300">
              <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-zinc-200">আলো ও লাইটিং:</strong> {currentScene.lighting}
              </span>
            </div>

            <div className="p-2.5 bg-zinc-950/60 rounded-lg border border-zinc-800/80 mt-2">
              <span className="font-semibold text-zinc-300 block mb-1">
                ডিরেক্টরের নোট:
              </span>
              <p className="text-zinc-400 leading-relaxed text-[11px]">
                {currentScene.directorNotes}
              </p>
            </div>
          </div>
        </div>

        {/* AI Video Tool Prompt Card (One-click Runway / Kling generator) */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 shadow-sm flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                এআই ভিডিও প্রম্পট (Runway / Kling / Sora)
              </h3>
            </div>
            <button
              onClick={() => onOpenAIDirector(activeShot.visualDescription)}
              className="text-[11px] text-amber-400 hover:text-amber-300 font-medium underline transition-colors"
            >
              এআই দিয়ে কাস্টমাইজ করুন
            </button>
          </div>

          <p className="text-[11px] text-zinc-400 mb-2">
            এই শটের জন্য অপ্টিমাইজড সিনেমাটিক প্রম্পট। এক ক্লিকে কপি করে আপনার পছন্দের এআই ভিডিও টুলে পেস্ট করুন:
          </p>

          {/* Runway Prompt */}
          <div className="bg-zinc-950/80 border border-zinc-800/90 rounded-lg p-3 text-xs font-mono text-zinc-300 relative group mb-3">
            <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1 border-b border-zinc-800/60 pb-1">
              <span className="font-semibold text-emerald-400">Runway Gen-3 / Sora Prompt</span>
              <button
                onClick={() => handleCopyPrompt(activeShot.runwayPrompt, activeShot.id + '-runway')}
                className="flex items-center gap-1 text-zinc-300 hover:text-zinc-100 bg-zinc-800 px-2 py-0.5 rounded transition-colors"
              >
                {copiedShotId === activeShot.id + '-runway' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400">কপি হয়েছে!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span className="text-[10px]">কপি</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-zinc-300">
              {activeShot.runwayPrompt}
            </p>
          </div>

          {/* Kling AI Prompt */}
          <div className="bg-zinc-950/80 border border-zinc-800/90 rounded-lg p-3 text-xs font-mono text-zinc-300 relative group">
            <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1 border-b border-zinc-800/60 pb-1">
              <span className="font-semibold text-amber-400">Kling AI 1.5 Prompt</span>
              <button
                onClick={() => handleCopyPrompt(activeShot.klingPrompt, activeShot.id + '-kling')}
                className="flex items-center gap-1 text-zinc-300 hover:text-zinc-100 bg-zinc-800 px-2 py-0.5 rounded transition-colors"
              >
                {copiedShotId === activeShot.id + '-kling' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400">কপি হয়েছে!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span className="text-[10px]">কপি</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-zinc-300">
              {activeShot.klingPrompt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
