import React, { useState } from 'react';
import { X, Download, FileText, CodeXml, Printer, Check } from 'lucide-react';
import { FilmProject } from '../types/screenplay';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: FilmProject;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  project,
}) => {
  const [downloadedType, setDownloadedType] = useState<string | null>(null);

  if (!isOpen) return null;

  // Format entire screenplay as plain text
  const generateScriptText = () => {
    let out = `${project.title.toUpperCase()}\n`;
    out += `${project.subtitle}\n`;
    out += `মোট সময়কাল: ৫ মিনিট (৩০০ সেকেন্ড)\n`;
    out += `লগলাইন: ${project.logline}\n`;
    out += `ধারা: ${project.genre}\n\n`;
    out += `=========================================================\n`;
    out += `চরিত্র পরিচিতি:\n`;
    project.characters.forEach((c) => {
      out += `- ${c.name} (${c.role}): ${c.description}\n`;
    });
    out += `=========================================================\n\n`;

    project.scenes.forEach((scene) => {
      out += `\n${scene.title.toUpperCase()} [${scene.timeRange} - ${scene.durationSec} সেকেন্ড]\n`;
      out += `লোকেশন: ${scene.location}\n`;
      out += `লাইটিং: ${scene.lighting}\n`;
      out += `সারসংক্ষেপ: ${scene.summary}\n`;
      out += `ডিরেক্টর নোট: ${scene.directorNotes}\n`;
      out += `ব্যাকগ্রাউন্ড মিউজিক: ${scene.bgmScore.instrument} (${scene.bgmScore.mood})\n\n`;

      if (scene.climaxMonologue) {
        out += `--- [ক্লাইম্যাক্স মনোলগ] ---\n"${scene.climaxMonologue}"\n\n`;
      }

      out += `সংলাপ:\n`;
      scene.dialogue.forEach((d) => {
        out += `  ${d.speaker.toUpperCase()} (${d.emotion}):\n  "${d.text}"\n\n`;
      });

      out += `শট বিশ্লেষণ:\n`;
      scene.shots.forEach((s) => {
        out += `  শট #${s.shotNumber} (${s.shotType}) [${s.timeStart}s-${s.timeEnd}s]:\n`;
        out += `  - ভিজ্যুয়াল: ${s.visualDescription}\n`;
        out += `  - ক্যামেরা মুভমেন্ট: ${s.cameraMovement}\n`;
        out += `  - Runway Prompt: ${s.runwayPrompt}\n\n`;
      });
      out += `---------------------------------------------------------\n`;
    });

    return out;
  };

  // Format AI prompts as structured text
  const generatePromptsText = () => {
    let out = `# AI Video Generation Prompt Sheet: ${project.title}\n`;
    out += `# Runway Gen-3 Alpha / Kling AI 1.5 / Midjourney v6\n\n`;

    project.scenes.forEach((scene) => {
      out += `## ${scene.title} (${scene.timeRange})\n\n`;
      scene.shots.forEach((shot) => {
        out += `### Shot ${shot.shotNumber}: ${shot.shotType} [${shot.timeStart}s - ${shot.timeEnd}s]\n`;
        out += `Action: ${shot.visualDescription}\n`;
        out += `Lighting: ${shot.lightingMood}\n`;
        out += `Camera: ${shot.cameraMovement}\n\n`;
        out += `[Runway Gen-3 / Sora]:\n${shot.runwayPrompt}\n\n`;
        out += `[Kling AI]:\n${shot.klingPrompt}\n\n`;
        out += `[Midjourney v6]:\n${shot.midjourneyPrompt}\n\n`;
        out += `---\n\n`;
      });
    });

    return out;
  };

  const handleDownloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedType(type);
    setTimeout(() => setDownloadedType(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100">
                প্রোডাকশন প্যাকেজ রপ্তানি
              </h3>
              <p className="text-xs text-zinc-400">
                চিত্রনাট্য, প্রম্পট শিট এবং ডিরেক্টরের গাইড ডাউনলোড করুন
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

        {/* Options */}
        <div className="p-6 space-y-4">
          {/* Download Script */}
          <button
            onClick={() =>
              handleDownloadFile(
                generateScriptText(),
                'Anushochona_Full_Screenplay.txt',
                'script'
              )
            }
            className="w-full flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm text-zinc-100 block group-hover:text-amber-400 transition-colors">
                  পূর্ণাঙ্গ বাংলা চিত্রনাট্য (.TXT)
                </span>
                <span className="text-xs text-zinc-400">
                  ৫টি দৃশ্য, সমস্ত সংলাপ, ক্যামেরা শট ও ডিরেক্টর নোটসহ
                </span>
              </div>
            </div>
            {downloadedType === 'script' ? (
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <Check className="w-4 h-4" /> ডাউনলোড হয়েছে!
              </span>
            ) : (
              <Download className="w-4 h-4 text-zinc-400 group-hover:text-amber-400 transition-colors" />
            )}
          </button>

          {/* Download Prompts */}
          <button
            onClick={() =>
              handleDownloadFile(
                generatePromptsText(),
                'Anushochona_AI_Video_Prompts.txt',
                'prompts'
              )
            }
            className="w-full flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CodeXml className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm text-zinc-100 block group-hover:text-amber-400 transition-colors">
                  এআই ভিডিও প্রম্পট শিট (.TXT)
                </span>
                <span className="text-xs text-zinc-400">
                  Runway Gen-3, Kling ও Midjourney-র ১৫টি শটের প্রম্পট
                </span>
              </div>
            </div>
            {downloadedType === 'prompts' ? (
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <Check className="w-4 h-4" /> ডাউনলোড হয়েছে!
              </span>
            ) : (
              <Download className="w-4 h-4 text-zinc-400 group-hover:text-amber-400 transition-colors" />
            )}
          </button>

          {/* Download JSON data */}
          <button
            onClick={() =>
              handleDownloadFile(
                JSON.stringify(project, null, 2),
                'Anushochona_Project_Data.json',
                'json'
              )
            }
            className="w-full flex items-center justify-between p-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <CodeXml className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm text-zinc-100 block group-hover:text-amber-400 transition-colors">
                  স্টোরিবোর্ড ডেটা (.JSON)
                </span>
                <span className="text-xs text-zinc-400">
                  ডেভেলপার ও প্রোডাকশন অটোমেশনের জন্য স্ট্রাকচার্ড ডেটা
                </span>
              </div>
            </div>
            {downloadedType === 'json' ? (
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <Check className="w-4 h-4" /> ডাউনলোড হয়েছে!
              </span>
            ) : (
              <Download className="w-4 h-4 text-zinc-400 group-hover:text-amber-400 transition-colors" />
            )}
          </button>

          {/* Print Friendly */}
          <button
            onClick={handlePrint}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>প্রিন্ট করুন বা PDF হিসেবে সংরক্ষণ করুন</span>
          </button>
        </div>
      </div>
    </div>
  );
};
