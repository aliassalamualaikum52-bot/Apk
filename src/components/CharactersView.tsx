import React from 'react';
import { User, Sparkles, HeartHandshake, Skull, Crown, Heart } from 'lucide-react';
import { Character } from '../types/screenplay';

interface CharactersViewProps {
  characters: Character[];
  onOpenAIDirector: (promptContext: string) => void;
}

export const CharactersView: React.FC<CharactersViewProps> = ({
  characters,
  onOpenAIDirector,
}) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
        <h2 className="text-xl font-bold text-zinc-100 mb-1">
          চরিত্র ও কাস্টিং নির্দেশিকা (Character Dossier)
        </h2>
        <p className="text-xs text-zinc-400">
          ৫ মিনিটের নাট্যরূপের চরিত্রদের অভ্যন্তরীণ মানসিক দ্বন্দ্ব, পোশাক ও এআই ভিজ্যুয়াল সামঞ্জস্যের (Consistency) প্রোফাইল।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {characters.map((char) => {
          let roleIcon = <User className="w-5 h-5 text-zinc-400" />;
          let accentBorder = 'border-zinc-800';
          let accentBg = 'from-zinc-900 to-zinc-950';

          if (char.id === 'abir') {
            roleIcon = <HeartHandshake className="w-5 h-5 text-blue-400" />;
            accentBorder = 'border-blue-900/40 hover:border-blue-600/60';
            accentBg = 'from-blue-950/20 via-zinc-900 to-zinc-950';
          } else if (char.id === 'taniya') {
            roleIcon = <Heart className="w-5 h-5 text-rose-400" />;
            accentBorder = 'border-rose-900/40 hover:border-rose-600/60';
            accentBg = 'from-rose-950/20 via-zinc-900 to-zinc-950';
          } else if (char.id === 'riyad') {
            roleIcon = <Skull className="w-5 h-5 text-amber-500" />;
            accentBorder = 'border-amber-900/40 hover:border-amber-600/60';
            accentBg = 'from-amber-950/20 via-zinc-900 to-zinc-950';
          } else if (char.id === 'ruhi') {
            roleIcon = <Crown className="w-5 h-5 text-emerald-400" />;
            accentBorder = 'border-emerald-900/40 hover:border-emerald-600/60';
            accentBg = 'from-emerald-950/20 via-zinc-900 to-zinc-950';
          }

          return (
            <div
              key={char.id}
              className={`rounded-2xl border ${accentBorder} bg-gradient-to-b ${accentBg} p-5 space-y-4 shadow-sm transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${char.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                  >
                    {char.name[0]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-100">
                      {char.name} ({char.englishName})
                    </h3>
                    <p className="text-xs text-amber-400/90 font-medium">
                      {char.role}
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-zinc-950/60 border border-zinc-800">
                  {roleIcon}
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed">
                {char.description}
              </p>

              {/* Consistency & Costume Tips */}
              <div className="p-3 bg-zinc-950/70 rounded-xl border border-zinc-800/80 space-y-2 text-xs">
                <div className="font-semibold text-zinc-300">
                  {char.id === 'abir' && 'পোশাক ও লুক পরিবর্তন:'}
                  {char.id === 'taniya' && 'রূপান্তর ও অনুশোচনার লুক:'}
                  {char.id === 'riyad' && 'দেখনদারি ও নকল আভিজাত্য:'}
                  {char.id === 'ruhi' && 'ঐতিহ্যবাহী বধূবেশ:'}
                </div>
                <p className="text-[11px] text-zinc-400">
                  {char.id === 'abir' &&
                    'প্রথম ৩ দৃশ্যে সাধারণ সুতি শার্ট ও ভেজা ছাতা হাতে নিস্পাপ চেহারা; দৃশ্য ৪-এ আত্মবিশ্বাসী, রাজকীয় আইভরি শেরওয়ানি ও বরবেশ।'}
                  {char.id === 'taniya' &&
                    'প্রথম দৃশ্যে আধুনিক ফ্যাশনেবল পোশাক ও অহংকারী দৃষ্টি; শেষ ক্লাইম্যাক্সে এলোমেলো চুল, ভেজা শাড়ি ও অনুশোচনায় ভেজা চোখ।'}
                  {char.id === 'riyad' &&
                    'ডিজাইনার ব্লেজার, সোনালী রিস্টওয়াচ, দামি সানগ্লাস ও ক্রুয়েল হাসি।'}
                  {char.id === 'ruhi' &&
                    'ঐতিহ্যবাহী লাল বেনারসি শাড়ি, নাকে নথ, কপালে চন্দন ও শান্ত লাজুক পবিত্র হাসি।'}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() =>
                    onOpenAIDirector(
                      `${char.name} চরিত্রের জন্য অতিরিক্ত ব্যাকস্টোরি ও নতুন আবেগঘন সংলাপ তৈরি করুন।`
                    )
                  }
                  className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>চরিত্রের সংলাপ জেনারেট করুন</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
