import React, { useState } from 'react';
import { Check, Copy, Download, Mail, SquarePen } from 'lucide-react';
import { PolicyConfig } from '../types/privacyPolicy';
import { generateStandaloneDeletionHtml } from '../utils/policyGenerator';

interface AccountDeletionViewProps {
  config: PolicyConfig;
  onJumpToEditor: (fieldKey: keyof PolicyConfig) => void;
}

export const AccountDeletionView: React.FC<AccountDeletionViewProps> = ({
  config,
  onJumpToEditor,
}) => {
  const [userIdentifier, setUserIdentifier] = useState('');
  const [reason, setReason] = useState('');
  const [copiedEmailText, setCopiedEmailText] = useState(false);

  const emailSubject = `${config.appName} অ্যাকাউন্ট মুছে ফেলার অনুরোধ`;
  const emailBody = [
    `সম্মানিত ${config.ownerName},`,
    '',
    `আমি আমার ${config.appName} (${config.englishAppName}) অ্যাকাউন্ট এবং সংযুক্ত ব্যক্তিগত তথ্য স্থায়ীভাবে মুছে ফেলার অনুরোধ করছি।`,
    '',
    `নিবন্ধিত ইমেইল বা ফোন নম্বর: ${userIdentifier.trim() || '[এখানে লিখুন]'}`,
    reason.trim() ? `কারণ (ঐচ্ছিক): ${reason.trim()}` : '',
    '',
    'ধন্যবাদ।',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  const mailtoUrl = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const handleDownloadHtml = () => {
    const html = generateStandaloneDeletionHtml(config);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'delete-account.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyBody = async () => {
    try {
      await navigator.clipboard.writeText(`বিষয়: ${emailSubject}\n\n${emailBody}`);
      setCopiedEmailText(true);
      setTimeout(() => setCopiedEmailText(false), 2000);
    } catch {
      setCopiedEmailText(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-semibold text-emerald-800 mb-1">
            Google Play বাধ্যতামূলক শর্ত
          </p>
          <h2 className="font-serif-bn text-2xl sm:text-3xl font-bold text-stone-950 mb-2">
            অ্যাকাউন্ট ও তথ্য মুছে ফেলার নির্দেশিকা
          </h2>
          <p className="text-sm text-stone-600 max-w-2xl leading-relaxed">
            Play Store-এ অ্যাকাউন্টভিত্তিক অ্যাপ প্রকাশের জন্য অ্যাপের ভেতরে এবং একটি প্রকাশ্য ওয়েবপেজে অ্যাকাউন্ট ও তথ্য মুছে ফেলার স্পষ্ট ব্যবস্থা থাকা আবশ্যক।
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadHtml}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          delete-account.html ডাউনলোড
        </button>
      </div>

      {/* Preview of public account deletion instructions */}
      <article className="bg-white border border-stone-200 rounded-xl p-6 sm:p-10 space-y-8">
        <section className="space-y-3">
          <h3 className="font-serif-bn text-xl font-bold text-stone-950">
            ১. অ্যাপের ভেতর থেকে অ্যাকাউন্ট মুছে ফেলা
          </h3>
          <p className="text-[15px] text-stone-700 leading-relaxed">
            ব্যবহারকারীরা সরাসরি {config.appName} অ্যাপের ভেতর থেকেই নিজের অ্যাকাউন্ট মুছে ফেলতে পারবেন:{' '}
            {config.inAppDeletionPath.trim() ? (
              <strong className="text-stone-950">{config.inAppDeletionPath}</strong>
            ) : (
              <button
                type="button"
                onClick={() => onJumpToEditor('inAppDeletionPath')}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 bg-amber-100 text-amber-900 hover:bg-amber-200/90 font-medium cursor-pointer"
              >
                <SquarePen className="w-3 h-3" />
                [পূরণ করুন: অ্যাপের ভেতরে মুছে ফেলার পথ]
              </button>
            )}
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-stone-100">
          <h3 className="font-serif-bn text-xl font-bold text-stone-950">
            ২. কী কী তথ্য মুছে যাবে এবং কত সময় লাগবে
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-[15px] text-stone-700 leading-relaxed marker:text-emerald-800/70">
            <li>প্রোফাইল তথ্য (নাম, বায়ো, বয়স ও অ্যাকাউন্ট পরিচিতি)।</li>
            <li>আপলোড করা প্রোফাইল ছবি।</li>
            <li>ব্যক্তিগত চ্যাট ও সংযুক্ত যোগাযোগের তথ্য (অ্যাপের প্রকৃত সংরক্ষণ নীতি অনুযায়ী)।</li>
            <li>
              প্রক্রিয়াকরণের সময়সীমা:{' '}
              {config.deletionProcessingDays.trim() ? (
                <strong className="text-stone-950">{config.deletionProcessingDays}</strong>
              ) : (
                <button
                  type="button"
                  onClick={() => onJumpToEditor('deletionProcessingDays')}
                  className="inline rounded px-1.5 py-0.5 bg-amber-100 text-amber-900 hover:bg-amber-200/90 font-medium cursor-pointer"
                >
                  [পূরণ করুন: কত কার্যদিবস লাগবে]
                </button>
              )}
            </li>
            <li>
              ব্যাকআপ ও আইনি লগ সংরক্ষণ:{' '}
              {config.backupRetentionDays.trim() ? (
                <strong className="text-stone-950">{config.backupRetentionDays}</strong>
              ) : (
                <button
                  type="button"
                  onClick={() => onJumpToEditor('backupRetentionDays')}
                  className="inline rounded px-1.5 py-0.5 bg-amber-100 text-amber-900 hover:bg-amber-200/90 font-medium cursor-pointer"
                >
                  [পূরণ করুন: ব্যাকআপ মুছে যাওয়ার সময়সীমা]
                </button>
              )}
            </li>
          </ul>
        </section>

        <section className="space-y-4 pt-6 border-t border-stone-100">
          <h3 className="font-serif-bn text-xl font-bold text-stone-950">
            ৩. ইমেইলের মাধ্যমে অ্যাকাউন্ট মুছে ফেলার অনুরোধ খসড়া
          </h3>
          <p className="text-sm text-stone-600">
            যে ব্যবহারকারীর কাছে অ্যাপটি ইনস্টল করা নেই তিনি নিচের মতো ইমেইল পাঠিয়ে{' '}
            <strong className="text-stone-900">{config.contactEmail}</strong> ঠিকানায় অনুরোধ জানাতে পারবেন।
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-stone-700">
                নিবন্ধিত ইমেইল বা ফোন (নমুনা)
              </span>
              <input
                type="text"
                value={userIdentifier}
                onChange={(e) => setUserIdentifier(e.target.value)}
                placeholder="user@example.com"
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-stone-700">কারণ (ঐচ্ছিক)</span>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="অ্যাপ ব্যবহার করতে চাই না"
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
              />
            </label>
          </div>

          <pre className="whitespace-pre-wrap rounded-lg bg-stone-50 border border-stone-200 p-4 text-sm text-stone-800 font-sans leading-relaxed">
            {`বিষয়: ${emailSubject}\n\n${emailBody}`}
          </pre>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              ইমেইল অ্যাপে খুলুন
            </a>
            <button
              type="button"
              onClick={handleCopyBody}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copiedEmailText ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedEmailText ? 'কপি হয়েছে' : 'ইমেইল খসড়া কপি'}
            </button>
          </div>
        </section>
      </article>
    </div>
  );
};
