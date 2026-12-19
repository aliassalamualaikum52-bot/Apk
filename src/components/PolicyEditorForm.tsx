import React, { useEffect, useRef } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PolicyConfig, PolicyFieldMeta } from '../types/privacyPolicy';
import { POLICY_FIELDS_META } from '../data/banglaBondhuDefaults';
import { countCompletion } from '../utils/policyGenerator';

interface PolicyEditorFormProps {
  config: PolicyConfig;
  onChange: (next: PolicyConfig) => void;
  onReset: () => void;
  focusField?: keyof PolicyConfig | null;
  onViewPolicy: () => void;
}

const SECTION_GROUPS: { key: PolicyFieldMeta['section']; title: string; subtitle: string }[] = [
  {
    key: 'basic',
    title: '০১. প্রাথমিক প্রকাশনা তথ্য',
    subtitle: 'কার্যকর তারিখ, প্রযোজ্য আইন এবং প্রকাশ্য Privacy Policy ওয়েবপেজ লিংক।',
  },
  {
    key: 'storage',
    title: '০২. ডেটা সংগ্রহ ও প্রোফাইল ছবি সংরক্ষণ',
    subtitle: 'অ্যাকাউন্টের আসল তথ্য, ছবি কোথায় সংরক্ষিত হবে এবং সার্ভার হোস্টিং বিবরণ।',
  },
  {
    key: 'communication',
    title: '০৩. ব্যক্তিগত চ্যাট ও ভিডিও কল সুরক্ষা',
    subtitle: 'শুধু সত্যিকারের বাস্তবায়িত এনক্রিপশন ও ভিডিও কল SDK-এর নাম লিখুন।',
  },
  {
    key: 'thirdparty',
    title: '০৪. তৃতীয় পক্ষের পরিষেবা ও বিজ্ঞাপন',
    subtitle: 'Google Play Data Safety ফর্মের সাথে এই তালিকার হুবহু মিল থাকতে হবে।',
  },
  {
    key: 'deletion',
    title: '০৫. অ্যাকাউন্ট ও তথ্য মুছে ফেলার ব্যবস্থা',
    subtitle: 'অ্যাপের ভেতরের পথ, ওয়েব অনুরোধের লিংক এবং প্রক্রিয়াকরণের সময়সীমা।',
  },
  {
    key: 'safety',
    title: '০৬. নিরাপত্তা, রিপোর্ট ও ব্লক ব্যবস্থা',
    subtitle: '১৮+ Friendship অ্যাপের অপব্যবহার প্রতিরোধ ও মডারেশন পদ্ধতি।',
  },
];

export const PolicyEditorForm: React.FC<PolicyEditorFormProps> = ({
  config,
  onChange,
  onReset,
  focusField,
  onViewPolicy,
}) => {
  const inputRefs = useRef<Partial<Record<keyof PolicyConfig, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => {
    if (focusField && inputRefs.current[focusField]) {
      const el = inputRefs.current[focusField];
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.focus();
    }
  }, [focusField]);

  const requiredKeys = POLICY_FIELDS_META.filter((m) => m.requiredForFinal).map((m) => m.key);
  const status = countCompletion(config, requiredKeys);

  const handleUpdate = (key: keyof PolicyConfig, value: string) => {
    onChange({
      ...config,
      [key]: value,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-semibold text-emerald-800 mb-1">প্রকৃত তথ্য নির্ধারণ</p>
          <h2 className="font-serif-bn text-2xl sm:text-3xl font-bold text-stone-950 mb-2">
            তথ্য পূরণ ও নিরাপত্তা ফর্ম
          </h2>
          <p className="text-sm text-stone-600 max-w-2xl leading-relaxed">
            আপনার অ্যাপের প্রকৃত সার্ভার, ডেটাবেস, ভিডিও কল SDK ও সুরক্ষা ব্যবস্থা নিশ্চিত হওয়ার পর এখানে লিখুন। কোনো ঘর খালি রাখলে খসড়ায় সেটি স্পষ্টভাবে <span className="font-medium text-amber-900">[পূরণ করুন]</span> হিসেবে দেখাবে—কোনো কাল্পনিক তথ্য বসানো হবে না।
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            রিসেট
          </button>
          <button
            type="button"
            onClick={onViewPolicy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            খসড়া দেখুন
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress summary line */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600">
        <span>
          স্বয়ংক্রিয়ভাবে ব্রাউজারে সংরক্ষিত হচ্ছে · পূরণ হয়েছে{' '}
          <strong className="text-stone-900 tabular-nums">
            {status.filled} / {status.total}
          </strong>{' '}
          টি ঘর
        </span>
        <span className="tabular-nums font-semibold text-emerald-800">{status.percent}%</span>
      </div>

      {/* Fixed verified details */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-serif-bn text-lg font-bold text-stone-950">যাচাইকৃত মৌলিক তথ্য</h3>
          <p className="text-xs text-stone-500 mt-0.5">
            আপনার দেওয়া তথ্য অনুযায়ী এই ঘরগুলো আগেই পূরণ করা আছে; প্রয়োজনে সংশোধন করতে পারবেন।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">অ্যাপের নাম (বাংলা)</span>
            <input
              type="text"
              value={config.appName}
              onChange={(e) => handleUpdate('appName', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">অ্যাপের নাম (ইংরেজি)</span>
            <input
              type="text"
              value={config.englishAppName}
              onChange={(e) => handleUpdate('englishAppName', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">মালিকের নাম</span>
            <input
              type="text"
              value={config.ownerName}
              onChange={(e) => handleUpdate('ownerName', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">যোগাযোগের ইমেইল</span>
            <input
              type="email"
              value={config.contactEmail}
              onChange={(e) => handleUpdate('contactEmail', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">অ্যাপের ধরন</span>
            <input
              type="text"
              value={config.appCategory}
              onChange={(e) => handleUpdate('appCategory', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-stone-700">সর্বশেষ হালনাগাদ</span>
            <input
              type="text"
              value={config.lastUpdated}
              onChange={(e) => handleUpdate('lastUpdated', e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
            />
          </label>
        </div>
      </section>

      {/* Grouped technical fields */}
      {SECTION_GROUPS.map((group) => {
        const fields = POLICY_FIELDS_META.filter((m) => m.section === group.key);
        return (
          <section
            key={group.key}
            className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="font-serif-bn text-lg font-bold text-stone-950">{group.title}</h3>
              <p className="text-xs text-stone-500 mt-0.5">{group.subtitle}</p>
            </div>

            <div className="space-y-5">
              {fields.map((field) => {
                const isBlank = !config[field.key]?.trim();
                return (
                  <label key={field.key} className="block space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-stone-800">{field.label}</span>
                      {isBlank && (
                        <span className="text-xs font-medium text-amber-800">খালি আছে</span>
                      )}
                    </div>
                    {field.multiline ? (
                      <textarea
                        ref={(el) => {
                          inputRefs.current[field.key] = el;
                        }}
                        rows={3}
                        value={config[field.key]}
                        onChange={(e) => handleUpdate(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 resize-y leading-relaxed"
                      />
                    ) : (
                      <input
                        ref={(el) => {
                          inputRefs.current[field.key] = el;
                        }}
                        type="text"
                        value={config[field.key]}
                        onChange={(e) => handleUpdate(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700"
                      />
                    )}
                    <p className="text-xs text-stone-500 leading-relaxed">{field.helper}</p>
                  </label>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
