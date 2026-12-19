import React from 'react';
import { Play, Pause, RotateCcw, RotateCw, FastForward, Activity } from 'lucide-react';
import { Scene } from '../types/screenplay';

interface TimelinePlayerProps {
  currentTime: number;
  setCurrentTime: (time: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  playbackSpeed: number;
  setPlaybackSpeed: (speed: number) => void;
  scenes: Scene[];
  currentScene: Scene;
}

export const TimelinePlayer: React.FC<TimelinePlayerProps> = ({
  currentTime,
  setCurrentTime,
  isPlaying,
  setIsPlaying,
  playbackSpeed,
  setPlaybackSpeed,
  scenes,
  currentScene,
}) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
  };

  const handleStep = (delta: number) => {
    setCurrentTime(Math.min(300, Math.max(0, currentTime + delta)));
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 shadow-lg backdrop-blur-sm">
      {/* Top Info Bar: Current Scene & Emotional Arc */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
            চলমান দৃশ্য
          </span>
          <span className="text-xs text-zinc-400">·</span>
          <h3 className="text-sm font-semibold text-zinc-100">
            {currentScene.title}
          </h3>
          <span className="text-xs text-zinc-400 hidden sm:inline">
            ({currentScene.timeRange})
          </span>
        </div>

        {/* Emotional Tension Indicator */}
        <div className="flex items-center gap-2 text-xs">
          <Activity className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-zinc-400">আবেগঘন তীব্রতা:</span>
          <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-amber-500 to-rose-500 transition-all duration-300"
              style={{ width: `${currentScene.emotionalPacing}%` }}
            />
          </div>
          <span className="font-semibold text-zinc-300">
            {currentScene.emotionalPacing}%
          </span>
        </div>
      </div>

      {/* Visual Scene Timeline Track */}
      <div className="relative mb-2">
        {/* Scene Segments Bar */}
        <div className="h-2 w-full bg-zinc-800 rounded-full flex overflow-hidden cursor-pointer">
          {scenes.map((scene) => {
            const widthPct = (scene.durationSec / 300) * 100;
            const isCurrent = scene.id === currentScene.id;
            return (
              <div
                key={scene.id}
                onClick={() => setCurrentTime(scene.startSec)}
                title={`${scene.title} (${scene.timeRange})`}
                className={`h-full border-r border-zinc-950/60 transition-all ${
                  isCurrent
                    ? 'bg-amber-500'
                    : currentTime >= scene.startSec
                    ? 'bg-zinc-600'
                    : 'bg-zinc-800 hover:bg-zinc-700'
                }`}
                style={{ width: `${widthPct}%` }}
              />
            );
          })}
        </div>

        {/* Native Range Scrubber */}
        <input
          type="range"
          min="0"
          max="300"
          step="0.5"
          value={currentTime}
          onChange={handleSeek}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      {/* Scene Labels Row */}
      <div className="grid grid-cols-5 gap-1 text-[11px] text-zinc-400 mb-4 px-0.5">
        {scenes.map((scene) => (
          <button
            key={scene.id}
            onClick={() => setCurrentTime(scene.startSec)}
            className={`text-left truncate transition-colors hover:text-zinc-200 ${
              scene.id === currentScene.id ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            {scene.id}. {scene.title.split(':')[1]?.trim() || scene.title}
          </button>
        ))}
      </div>

      {/* Playback Controls & Time readout */}
      <div className="flex items-center justify-between gap-4 pt-1 border-t border-zinc-800/80">
        {/* Time display */}
        <div className="flex items-center gap-1.5 font-mono text-sm">
          <span className="text-zinc-100 font-semibold">{formatTime(currentTime)}</span>
          <span className="text-zinc-400">/</span>
          <span className="text-zinc-400">05:00</span>
        </div>

        {/* Core Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleStep(-10)}
            title="১০ সেকেন্ড পেছনে যান"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center font-bold shadow-md hover:scale-105 active:scale-95 transition-all"
            title={isPlaying ? 'বিরতি দিন' : 'প্লে করুন'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={() => handleStep(10)}
            title="১০ সেকেন্ড সামনে যান"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-1.5">
          <FastForward className="w-3.5 h-3.5 text-zinc-400 hidden sm:block" />
          <div className="flex items-center bg-zinc-800/80 rounded-lg p-0.5 text-xs">
            {[0.75, 1.0, 1.25, 1.5].map((speed) => (
              <button
                key={speed}
                onClick={() => setPlaybackSpeed(speed)}
                className={`px-2 py-0.5 rounded-md transition-colors ${
                  playbackSpeed === speed
                    ? 'bg-amber-500 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
