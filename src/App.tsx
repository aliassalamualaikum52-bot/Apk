import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { AppView, PolicyConfig } from './types/privacyPolicy';
import { DEFAULT_POLICY_CONFIG, INITIAL_CHECKLIST_ITEMS } from './data/banglaBondhuDefaults';
import { PrivacyPolicyDocument } from './components/PrivacyPolicyDocument';
import { PolicyEditorForm } from './components/PolicyEditorForm';
import { AccountDeletionView } from './components/AccountDeletionView';
import { PlayStoreChecklist } from './components/PlayStoreChecklist';

const CONFIG_STORAGE_KEY = 'bangla_bondhu_policy_config_v1';
const CHECKLIST_STORAGE_KEY = 'bangla_bondhu_playstore_checklist_v1';

const NAV_TABS: { id: AppView; label: string }[] = [
  { id: 'policy', label: 'গোপনীয়তা নীতি' },
  { id: 'editor', label: 'তথ্য পূরণ' },
  { id: 'deletion', label: 'অ্যাকাউন্ট মুছে ফেলা' },
  { id: 'checklist', label: 'Play Store প্রস্তুতি' },
];

export default function App() {
  const [view, setView] = useState<AppView>('policy');
  const [focusField, setFocusField] = useState<keyof PolicyConfig | null>(null);

  const [config, setConfig] = useState<PolicyConfig>(() => {
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_POLICY_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // ignore invalid stored state
    }
    return DEFAULT_POLICY_CONFIG;
  });

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore invalid stored state
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage quota failures
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage quota failures
    }
  }, [checkedIds]);

  const handleJumpToEditor = (fieldKey?: keyof PolicyConfig) => {
    setFocusField(fieldKey || null);
    setView('editor');
  };

  const handleToggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_POLICY_CONFIG);
    setFocusField(null);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 flex flex-col">
      {/* Top navigation header */}
      <header className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-stone-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-800 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="font-serif-bn text-base font-bold text-stone-950 truncate leading-tight">
                {config.appName}
              </p>
              <p className="text-xs text-stone-500 truncate leading-tight">
                {config.englishAppName} · Privacy Policy ও Play Store প্রস্তুতি
              </p>
            </div>
          </div>

          <nav aria-label="প্রধান নেভিগেশন" className="hidden md:flex items-center gap-1 p-1 bg-stone-200/60 rounded-lg">
            {NAV_TABS.map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id !== 'editor') setFocusField(null);
                    setView(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    active
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="md:hidden border-t border-stone-200/80 px-3 py-2 flex items-center gap-1 overflow-x-auto"
        >
          {NAV_TABS.map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id !== 'editor') setFocusField(null);
                  setView(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'text-stone-700 hover:bg-stone-200/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main workspace content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 print:p-0 print:max-w-none">
        {view === 'policy' && (
          <PrivacyPolicyDocument config={config} onJumpToEditor={handleJumpToEditor} />
        )}

        {view === 'editor' && (
          <PolicyEditorForm
            config={config}
            onChange={setConfig}
            onReset={handleResetConfig}
            focusField={focusField}
            onViewPolicy={() => {
              setFocusField(null);
              setView('policy');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'deletion' && (
          <AccountDeletionView config={config} onJumpToEditor={handleJumpToEditor} />
        )}

        {view === 'checklist' && (
          <PlayStoreChecklist
            config={config}
            items={INITIAL_CHECKLIST_ITEMS}
            checkedIds={checkedIds}
            onToggle={handleToggleChecklist}
          />
        )}
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-stone-200 py-6 text-center text-xs text-stone-500 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            {config.appName} ({config.englishAppName}) · মালিক: {config.ownerName}
          </span>
          <span>যোগাযোগ: {config.contactEmail}</span>
        </div>
      </footer>
    </div>
  );
}
