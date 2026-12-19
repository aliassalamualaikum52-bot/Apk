import React, { useState } from 'react';
import { X, Sparkles, Send, Copy, Check, Loader2, MessageSquare, Lightbulb } from 'lucide-react';

interface DirectorAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  initialDialogue?: string;
}

export const DirectorAIModal: React.FC<DirectorAIModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = '',
  initialDialogue = '',
}) => {
  const [prompt, setPrompt] = useState(initialPrompt || '');
  const [actionType, setActionType] = useState<
    'polish_dialogue' | 'generate_prompts' | 'voiceover_monologue' | 'general'
  >('general');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (
    customAction?: 'polish_dialogue' | 'generate_prompts' | 'voiceover_monologue' | 'general',
    customPrompt?: string
  ) => {
    const act = customAction || actionType;
    const textPrompt = customPrompt || prompt;

    if (!textPrompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/director', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: act,
          prompt: textPrompt,
          sceneContext: initialDialogue || '৫ মিনিটের শর্ট ফিল্ম অনুশোচনা',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setResult(data.text);
      } else {
        setError(data.error || 'কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      }
    } catch (err: any) {
      setError(err?.message || 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি।');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const presets = [
    {
      title: 'তানিয়ার বুকফাটা অনুশোচনা',
      action: 'voiceover_monologue' as const,
      text: 'তানিয়া কাচের বাইরে দাঁড়িয়ে আবিরের বিয়ে দেখার সময় তার মনের অনুশোচনার একটি গভীর বুকফাটা মনোলগ লিখুন।',
    },
    {
      title: 'বৃষ্টির দৃশ্যের সংলাপ পলিশ',
      action: 'polish_dialogue' as const,
      text: 'আবির ও তানিয়ার বৃষ্টির দৃশ্যটিতে আবিরের আকুলতা এবং তানিয়ার তাচ্ছিল্যের সংলাপ আরও গভীর ও সিনেমাটিক করুন।',
    },
    {
      title: 'সিনেমাটিক AI ভিডিও প্রম্পট',
      action: 'generate_prompts' as const,
      text: 'বিয়ের আলো ও বাইরের বৃষ্টির বৈপরীত্য ফুটিয়ে তোলার জন্য Runway Gen-3 ও Kling এর প্রম্পট তৈরি করুন।',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100">
                এআই ফিল্ম ডিরেক্টর অ্যাসিস্ট্যান্ট
              </h3>
              <p className="text-xs text-zinc-400">
                Gemini 3.8 Flash দ্বারা পরিচালিত বাংলা চিত্রনাট্য ও প্রম্পট কনসালটেন্ট
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {/* Quick Presets */}
          <div>
            <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              দ্রুত ডিরেকশন প্রম্পট:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActionType(p.action);
                    setPrompt(p.text);
                    handleGenerate(p.action, p.text);
                  }}
                  className="p-2.5 text-left rounded-xl bg-zinc-950/60 border border-zinc-800 hover:border-amber-500/50 transition-all text-xs text-zinc-300 hover:text-zinc-100"
                >
                  <span className="font-semibold text-amber-400 block mb-0.5">
                    {p.title}
                  </span>
                  <span className="text-[11px] text-zinc-400 line-clamp-2">
                    {p.text}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input Form */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300 block">
              আপনার নির্দেশনা বা পরিবর্তনের বিষয় লিখুন:
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="যেমন: তানিয়ার অনুশোচনা দৃশ্যে আর কী কী প্রতীকী উপাদান যোগ করা যেতে পারে?"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none"
            />
          </div>

          {/* Action Button */}
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleGenerate()}
              disabled={loading || !prompt.trim()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-xs shadow-md transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>তৈরি করা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>ডিরেক্টর পরামর্শ তৈরি করুন</span>
                </>
              )}
            </button>
          </div>

          {/* Error display */}
          {error && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800 text-rose-300 text-xs">
              {error}
            </div>
          )}

          {/* Result Box */}
          {result && (
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/90 relative group">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-xs">
                <span className="font-bold text-amber-400 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  ডিরেক্টরের আউটপুট:
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>কপি করুন</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap font-sans max-h-72 overflow-y-auto pr-1">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
