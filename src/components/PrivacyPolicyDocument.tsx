import React, { useState } from 'react';
import { Check, Copy, Download, FileText, Printer, SquarePen } from 'lucide-react';
import { PolicyConfig } from '../types/privacyPolicy';
import {
  buildPrivacyPolicySections,
  countCompletion,
  generateMarkdownPolicy,
  generatePlainTextPolicy,
  generateStandalonePrivacyHtml,
} from '../utils/policyGenerator';
import { POLICY_FIELDS_META } from '../data/banglaBondhuDefaults';

interface PrivacyPolicyDocumentProps {
  config: PolicyConfig;
  onJumpToEditor: (fieldKey?: keyof PolicyConfig) => void;
}

export const PrivacyPolicyDocument: React.FC<PrivacyPolicyDocumentProps> = ({
  config,
  onJumpToEditor,
}) => {
  const [copied, setCopied] = useState(false);
  const sections = buildPrivacyPolicySections(config);
  const requiredKeys = POLICY_FIELDS_META.filter((m) => m.requiredForFinal).map((m) => m.key);
  const status = countCompletion(config, requiredKeys);

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(generatePlainTextPolicy(config));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const renderInlineTokens = (text: string) => {
    const parts: React.ReactNode[] = [];
    const regex = /\[\[FIELD:([^|]+)\|([^\]]+)\]\]/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const fieldKey = match[1] as keyof PolicyConfig;
      const label = match[2];
      parts.push(
        <button
          key={`${fieldKey}-${match.index}`}
          type="button"
          onClick={() => onJumpToEditor(fieldKey)}
          title="এই তথ্যটি পূরণ করতে ক্লিক করুন"
          className="inline text-left rounded px-1.5 py-0.5 bg-amber-100 text-amber-900 hover:bg-amber-200/90 transition-colors font-medium print:bg-transparent print:px-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          [পূরণ করুন: {label}]
        </button>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left sticky section navigation */}
      <aside className="lg:col-span-3 lg:sticky lg:top-24 print:hidden space-y-6">
        <div className="border-b border-stone-200 pb-5">
          <p className="text-xs font-semibold text-stone-500 mb-2">খসড়ার অগ্রগতি</p>
          <p className="text-sm text-stone-900 font-semibold tabular-nums mb-2">
            {status.filled} / {status.total} তথ্য পূরণ হয়েছে
          </p>
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-emerald-800 transition-all duration-300"
              style={{ width: `${status.percent}%` }}
            />
          </div>
          <p className="text-xs text-stone-600 leading-relaxed mb-3">
            {status.remaining > 0
              ? `আরো ${status.remaining}টি অংশে বাস্তব তথ্য বসানো বাকি আছে। হলুদ চিহ্নিত অংশে ক্লিক করে সরাসরি পূরণ করুন।`
              : 'সবগুলো প্রাথমিক তথ্য পূরণ হয়েছে। প্রকাশের আগে একবার আইনি ও কারিগরি যাচাই করুন।'}
          </p>
          <button
            type="button"
            onClick={() => onJumpToEditor()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
          >
            <SquarePen className="w-3.5 h-3.5" />
            তথ্য পূরণ ফর্মে যান
          </button>
        </div>

        <nav aria-label="নীতির অনুচ্ছেদসমূহ" className="hidden lg:block">
          <p className="text-xs font-semibold text-stone-500 mb-3">সূচিপত্র</p>
          <ul className="space-y-1.5 text-sm">
            {sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#policy-${sec.id}`}
                  className="block py-1 text-stone-600 hover:text-stone-950 transition-colors leading-snug"
                >
                  <span className="tabular-nums text-stone-400 mr-1.5">{sec.number}.</span>
                  {sec.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main legal document canvas */}
      <article className="lg:col-span-9 bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-10 md:p-12 print:border-0 print:shadow-none print:p-0">
        {/* Document actions bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-stone-200 print:hidden">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span>বাংলা খসড়া</span>
            <span aria-hidden="true">·</span>
            <span>{config.platform}</span>
            <span aria-hidden="true">·</span>
            <span>বয়সসীমা {config.minimumAge}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'কপি হয়েছে' : 'কপি করুন'}
            </button>

            <button
              type="button"
              onClick={() =>
                downloadFile(
                  generateMarkdownPolicy(config),
                  'bangla-bondhu-privacy-policy-bn.md',
                  'text/markdown;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <FileText className="w-3.5 h-3.5" />
              Markdown
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <Printer className="w-3.5 h-3.5" />
              প্রিন্ট / PDF
            </button>

            <button
              type="button"
              onClick={() =>
                downloadFile(
                  generateStandalonePrivacyHtml(config),
                  'privacy-policy.html',
                  'text/html;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              <Download className="w-3.5 h-3.5" />
              HTML ওয়েবপেজ
            </button>
          </div>
        </div>

        {/* Formal document header */}
        <header className="mb-10 max-w-[68ch]">
          <p className="text-sm font-semibold text-emerald-800 mb-2">
            {config.appCategory} · Google Play Store প্রকাশের খসড়া
          </p>
          <h1 className="font-serif-bn text-3xl sm:text-4xl font-bold text-stone-950 leading-tight mb-4 text-balance">
            {config.appName} ({config.englishAppName}) — গোপনীয়তা নীতি
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-600">
            <span>মালিক: {config.ownerName}</span>
            <span aria-hidden="true">·</span>
            <span>{config.contactEmail}</span>
            <span aria-hidden="true">·</span>
            <span>সর্বশেষ হালনাগাদ: {config.lastUpdated}</span>
          </div>
        </header>

        {/* Sections */}
        <div className="space-y-10 max-w-[70ch]">
          {sections.map((section) => (
            <section key={section.id} id={`policy-${section.id}`} className="scroll-mt-24">
              <h2 className="font-serif-bn text-xl font-bold text-stone-950 pb-2 mb-4 border-b border-stone-200">
                <span className="tabular-nums text-emerald-800 mr-2">{section.number}.</span>
                {section.title}
              </h2>

              <div className="space-y-4 text-[15.5px] leading-[1.85] text-stone-800">
                {section.blocks.map((block, bIdx) => {
                  if (block.type === 'paragraph' && block.text) {
                    return <p key={bIdx}>{renderInlineTokens(block.text)}</p>;
                  }
                  if (block.type === 'list' && block.items) {
                    return (
                      <ul key={bIdx} className="list-disc pl-6 space-y-2 marker:text-emerald-800/70">
                        {block.items.map((item, iIdx) => (
                          <li key={iIdx}>{renderInlineTokens(item)}</li>
                        ))}
                      </ul>
                    );
                  }
                  return null;
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <span>
            © {new Date().getFullYear()} {config.appName} ({config.englishAppName}) · {config.ownerName}
          </span>
          <span>প্রকাশের আগে প্রকৃত তথ্য ও প্রযোজ্য আইন অনুযায়ী চূড়ান্ত যাচাই করুন।</span>
        </footer>
      </article>
    </div>
  );
};
