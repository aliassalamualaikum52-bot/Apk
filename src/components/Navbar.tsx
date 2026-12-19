import React from 'react';
import { Film, Sparkles, Download, Volume2, VolumeX, Users, Clapperboard, FileText, CodeXml } from 'lucide-react';

interface NavbarProps {
  activeTab: 'director' | 'screenplay' | 'prompts' | 'characters';
  setActiveTab: (tab: 'director' | 'screenplay' | 'prompts' | 'characters') => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  onOpenAIDirector: () => void;
  onOpenExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isMuted,
  setIsMuted,
  onOpenAIDirector,
  onOpenExport,
}) => {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand & Project Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-rose-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-sm">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-zinc-100 tracking-tight">
                অনুশোচনা
              </h1>
              <span className="text-xs text-zinc-400 font-medium">·</span>
              <span className="text-xs text-amber-400/90 font-medium tracking-wide">
                ৫ মিনিটের সিনেমাটিক শর্ট ফিল্ম
              </span>
            </div>
            <p className="text-xs text-zinc-400 hidden sm:block">
              এক ব্যর্থ প্রেমের গল্প · চিত্রনাট্য, স্টোরিবোর্ড ও এআই প্রম্পট স্টুডিও
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <nav className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
          <button
            onClick={() => setActiveTab('director')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'director'
                ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Clapperboard className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">ডিরেক্টর স্টুডিও</span>
            <span className="md:hidden">স্টুডিও</span>
          </button>

          <button
            onClick={() => setActiveTab('screenplay')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'screenplay'
                ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>চিত্রনাট্য</span>
          </button>

          <button
            onClick={() => setActiveTab('prompts')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'prompts'
                ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <CodeXml className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden md:inline">ভিডিও প্রম্পট</span>
            <span className="md:hidden">প্রম্পট</span>
          </button>

          <button
            onClick={() => setActiveTab('characters')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'characters'
                ? 'bg-zinc-800 text-zinc-100 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden md:inline">চরিত্রাবলী</span>
            <span className="md:hidden">চরিত্র</span>
          </button>
        </nav>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2">
          {/* Audio toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? 'সাউন্ড চালু করুন' : 'সাউন্ড মিউট করুন'}
            className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
              !isMuted
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* AI Director Assistant */}
          <button
            onClick={onOpenAIDirector}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-600/90 to-rose-600/90 hover:from-amber-600 hover:to-rose-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">এআই ডিরেক্টর</span>
          </button>

          {/* Export Button */}
          <button
            onClick={onOpenExport}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-lg text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">রপ্তানি</span>
          </button>
        </div>
      </div>
    </header>
  );
};
