import React from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { ChecklistItem, PolicyConfig } from '../types/privacyPolicy';

interface PlayStoreChecklistProps {
  config: PolicyConfig;
  items: ChecklistItem[];
  checkedIds: string[];
  onToggle: (id: string) => void;
}

export const PlayStoreChecklist: React.FC<PlayStoreChecklistProps> = ({
  config,
  items,
  checkedIds,
  onToggle,
}) => {
  const groups = Array.from(new Set(items.map((item) => item.group)));
  const completedCount = checkedIds.filter((id) => items.some((i) => i.id === id)).length;

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="pb-6 border-b border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-800 mb-1">Google Play Store</p>
          <h2 className="font-serif-bn text-2xl sm:text-3xl font-bold text-stone-950 mb-2">
            প্রকাশের ফর্ম ও প্রস্তুতির তালিকা
          </h2>
          <p className="text-sm text-stone-600 max-w-2xl leading-relaxed">
            আপনার দেওয়া তথ্য অনুযায়ী প্রাথমিক প্রকাশের সারসংক্ষেপ এবং Play Console-এ অ্যাপ জমা দেওয়ার আগে করণীয় ধাপগুলো।
          </p>
        </div>

        <p className="text-sm font-semibold text-stone-900 tabular-nums shrink-0">
          সম্পন্ন: {completedCount} / {items.length}
        </p>
      </div>

      {/* Primary submission table */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200">
          <h3 className="font-serif-bn text-lg font-bold text-stone-950">
            প্রাথমিক প্রকাশের ফর্ম
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-600 border-b border-stone-200">
              <tr>
                <th className="px-6 py-3 font-semibold w-1/3">ফর্মের বিষয়</th>
                <th className="px-6 py-3 font-semibold">বর্তমান তথ্য</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-800">
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">অ্যাপের নাম</td>
                <td className="px-6 py-3.5 font-semibold">
                  {config.appName} ({config.englishAppName})
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">মালিকের নাম</td>
                <td className="px-6 py-3.5">{config.ownerName}</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">যোগাযোগ</td>
                <td className="px-6 py-3.5 break-all">{config.contactEmail}</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">অ্যাপের ধরন</td>
                <td className="px-6 py-3.5">{config.appCategory} · Android</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">বয়সসীমা</td>
                <td className="px-6 py-3.5">{config.minimumAge}</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">Play Console</td>
                <td className="px-6 py-3.5">
                  এখনো খোলা হয়নি ·{' '}
                  <a
                    href="https://play.google.com/console/signup"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 font-semibold hover:underline underline-offset-4"
                  >
                    অফিশিয়াল সাইনআপ
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">Privacy Policy URL</td>
                <td className="px-6 py-3.5 break-all">
                  {config.publicPolicyUrl.trim() || 'খসড়া প্রস্তুত; আসল তথ্য পূরণ করে ওয়েবপেজে প্রকাশ করতে হবে'}
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-stone-600">Account Deletion URL</td>
                <td className="px-6 py-3.5 break-all">
                  {config.deletionPageUrl.trim() || 'খসড়া নির্দেশিকা প্রস্তুত; প্রকাশ্য ওয়েবপেজে যুক্ত করতে হবে'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Important 18+ compliance notice */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 space-y-2">
        <h3 className="font-serif-bn text-base font-bold text-amber-950">
          গুরুত্বপূর্ণ: ১৮+ অ্যাকাউন্ট মালিকের নিয়ম
        </h3>
        <p className="text-sm text-amber-900 leading-relaxed">
          Google-এর নিয়ম অনুযায়ী Play Console অ্যাকাউন্ট খোলার জন্য কমপক্ষে ১৮ বছর বয়স, পরিচয় যাচাই এবং এককালীন ২৫ মার্কিন ডলার ফি প্রয়োজন। মালিকের বয়স ১৮ বছরের কম হলে কোনো প্রাপ্তবয়স্ক ব্যক্তিকে প্রকৃত অ্যাকাউন্ট মালিক ও দায়িত্বশীল প্রকাশক হতে হবে—ভুল বয়স বা পরিচয় দিয়ে যাচাই করা যাবে না।
        </p>
      </section>

      {/* Interactive checklist */}
      <div className="space-y-8">
        {groups.map((group) => {
          const groupItems = items.filter((item) => item.group === group);
          return (
            <section key={group} className="space-y-3">
              <h3 className="font-serif-bn text-lg font-bold text-stone-950 pb-2 border-b border-stone-200">
                {group}
              </h3>
              <ul className="divide-y divide-stone-200 bg-white border border-stone-200 rounded-xl overflow-hidden">
                {groupItems.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onToggle(item.id)}
                        className="w-full text-left px-5 py-4 flex items-start gap-3.5 hover:bg-stone-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-emerald-800 border-emerald-800 text-white'
                              : 'bg-white border-stone-300'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span className="space-y-1 flex-1">
                          <span
                            className={`block text-sm font-semibold leading-snug ${
                              isChecked ? 'line-through text-stone-400' : 'text-stone-900'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="block text-xs text-stone-600 leading-relaxed">
                            {item.detail}
                          </span>
                          {item.officialUrl && (
                            <span className="block pt-1">
                              <a
                                href={item.officialUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
                              >
                                {item.officialLabel || item.officialUrl}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};
