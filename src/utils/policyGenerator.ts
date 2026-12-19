import { PolicyConfig } from '../types/privacyPolicy';

export interface PolicyBlock {
  type: 'paragraph' | 'list';
  text?: string;
  items?: string[];
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  blocks: PolicyBlock[];
}

/**
 * Helper token format: [[FIELD:key|fallback label]]
 * Allows UI to render unfilled fields as interactive editable hints
 * while exports convert them to clear Bengali [পূরণ করুন: ...] brackets.
 */
function fieldToken(config: PolicyConfig, key: keyof PolicyConfig, fallback: string): string {
  const val = config[key]?.trim();
  if (val) return val;
  return `[[FIELD:${key}|${fallback}]]`;
}

export function stripTokensForText(text: string): string {
  return text.replace(/\[\[FIELD:[^|]+\|([^\]]+)\]\]/g, '[পূরণ করুন: $1]');
}

export function countCompletion(config: PolicyConfig, requiredKeys: (keyof PolicyConfig)[]) {
  const filled = requiredKeys.filter((k) => Boolean(config[k]?.trim())).length;
  return {
    filled,
    total: requiredKeys.length,
    remaining: requiredKeys.length - filled,
    percent: Math.round((filled / requiredKeys.length) * 100),
  };
}

export function buildPrivacyPolicySections(config: PolicyConfig): PolicySection[] {
  const f = (key: keyof PolicyConfig, fallback: string) => fieldToken(config, key, fallback);

  return [
    {
      id: 'intro',
      number: '১',
      title: 'পরিচিতি ও নীতির উদ্দেশ্য',
      blocks: [
        {
          type: 'paragraph',
          text: `${config.appName} (${config.englishAppName}) একটি ${config.appCategory} অ্যান্ড্রয়েড অ্যাপ, যা ${config.ownerName} কর্তৃক পরিচালিত ও প্রকাশিত হওয়ার জন্য প্রস্তুত করা হচ্ছে। এই গোপনীয়তা নীতিটি (Privacy Policy) ব্যাখ্যা করে যে আপনি যখন ${config.appName} অ্যাপ ব্যবহার করেন তখন আমরা কী ধরনের তথ্য সংগ্রহ করি, কীভাবে তা সংরক্ষণ ও ব্যবহার করি, কীভাবে সুরক্ষা দেওয়ার চেষ্টা করি এবং আপনি কীভাবে আপনার তথ্য নিয়ন্ত্রণ বা মুছে ফেলতে পারেন।`,
        },
        {
          type: 'paragraph',
          text: `গুরুত্বপূর্ণ খসড়া নোট: এই নীতিটি একটি প্রাথমিক বাংলা খসড়া। অ্যাপের প্রকৃত ডেটাবেস, স্টোরেজ, ভিডিও কল প্রযুক্তি এবং তৃতীয় পক্ষের পরিষেবাগুলো চূড়ান্ত হওয়ার আগে [পূরণ করুন] চিহ্নিত অংশগুলো যাচাই করে বাস্তব তথ্য বসাতে হবে এবং কোনো কাল্পনিক তথ্যসহ এটি প্রকাশ করা যাবে না।`,
        },
        {
          type: 'list',
          items: [
            `অ্যাপের নাম: ${config.appName} (${config.englishAppName})`,
            `প্ল্যাটফর্ম ও ধরন: ${config.platform} · ${config.appCategory}`,
            `মালিক ও দায়িত্বশীল প্রকাশক: ${config.ownerName}`,
            `যোগাযোগের ইমেইল: ${config.contactEmail}`,
            `কার্যকর তারিখ: ${f('effectiveDate', 'প্রকাশের চূড়ান্ত তারিখ নির্ধারণ করুন')}`,
            `সর্বশেষ হালনাগাদ: ${config.lastUpdated}`,
          ],
        },
      ],
    },
    {
      id: 'age-limit',
      number: '২',
      title: `বয়সসীমা ও শিশু নিরাপত্তা (${config.minimumAge})`,
      blocks: [
        {
          type: 'paragraph',
          text: `${config.appName} অ্যাপটি শুধুমাত্র ১৮ বছর বা তার বেশি বয়সী প্রাপ্তবয়স্ক ব্যবহারকারীদের (${config.minimumAge}) জন্য তৈরি। আমরা জেনেশুনে ১৮ বছরের কম বয়সী কোনো শিশুর কাছ থেকে ব্যক্তিগত তথ্য সংগ্রহ করি না এবং তাদের জন্য অ্যাকাউন্ট খোলার অনুমতি দিই না।`,
        },
        {
          type: 'paragraph',
          text: `আপনি যদি মনে করেন যে ১৮ বছরের কম বয়সী কেউ আমাদের অ্যাপে অ্যাকাউন্ট খুলেছে বা তার তথ্য জমা দিয়েছে, অনুগ্রহ করে অবিলম্বে ${config.contactEmail} ঠিকানায় আমাদের জানান। যাচাই করার পর আমরা সংশ্লিষ্ট অ্যাকাউন্ট ও তথ্য স্থায়ীভাবে মুছে ফেলার ব্যবস্থা করব।`,
        },
      ],
    },
    {
      id: 'data-collected',
      number: '৩',
      title: 'আমরা কী ধরনের তথ্য সংগ্রহ করি',
      blocks: [
        {
          type: 'paragraph',
          text: `অ্যাপের মূল বন্ধুত্ব ও যোগাযোগমূলক ফিচারগুলো সচল রাখতে শুধুমাত্র প্রয়োজনীয় তথ্যই সংগ্রহ করা হবে। প্রকৃত কারিগরি কাঠামো অনুযায়ী নিচের তালিকাটি চূড়ান্ত করতে হবে:`,
        },
        {
          type: 'list',
          items: [
            `অ্যাকাউন্ট ও প্রোফাইল তথ্য: ${f('collectedAccountFields', 'প্রকৃত সংগৃহীত ফিল্ডগুলো লিখুন, যেমন নাম, ইমেইল/ফোন নম্বর, জন্মতারিখ/বয়স যাচাই, সংক্ষিপ্ত বায়ো, শহর/অবস্থান')}`,
            `প্রোফাইল ছবি ও মিডিয়া: ব্যবহারকারী স্বেচ্ছায় যে প্রোফাইল ছবি আপলোড করবেন তা প্রোফাইল প্রদর্শনের জন্য ব্যবহৃত হবে।`,
            `ব্যক্তিগত চ্যাট ও যোগাযোগের তথ্য: অ্যাপের ভেতরে পাঠানো বার্তা ও যোগাযোগের প্রয়োজনীয় মেটাডেটা (যেমন প্রেরক, প্রাপক ও সময়)।`,
            `ভিডিও কলের জন্য প্রয়োজনীয় অনুমতি: লাইভ ভিডিও ও অডিও কলের জন্য ব্যবহারকারীর স্পষ্ট অনুমতিক্রমে ক্যামেরা ও মাইক্রোফোন অ্যাক্সেস।`,
            `নিরাপত্তা ও অপব্যবহার প্রতিরোধ তথ্য: ব্যবহারকারীর করা রিপোর্ট, ব্লক তালিকা এবং স্প্যাম বা হয়রানি শনাক্তে প্রয়োজনীয় মৌলিক লগ।`,
            `কারিগরি ও ডিভাইস তথ্য (যদি প্রযোজ্য হয়): অ্যাপ ক্র্যাশ, কর্মক্ষমতা এবং ত্রুটি সংশোধনের জন্য ব্যবহৃত সীমিত ডিভাইস বা অ্যাপ সংস্করণ তথ্য — ${f('analyticsAndAds', 'অ্যানালিটিক্স, ক্র্যাশ রিপোর্ট ও বিজ্ঞাপন SDK সম্পর্কে প্রকৃত তথ্য লিখুন')}`,
          ],
        },
        {
          type: 'paragraph',
          text: `আমরা অ্যাপের কার্যকারিতার সাথে সম্পর্কহীন অপ্রয়োজনীয় ব্যক্তিগত তথ্য বা গোপন ফাইল সংগ্রহ করব না।`,
        },
      ],
    },
    {
      id: 'data-usage',
      number: '৪',
      title: 'আমরা এই তথ্য কীভাবে ব্যবহার করি',
      blocks: [
        {
          type: 'list',
          items: [
            'ব্যবহারকারীর অ্যাকাউন্ট তৈরি, লগইন এবং পরিচয় যাচাই করতে।',
            'অন্য প্রাপ্তবয়স্ক ব্যবহারকারীদের সাথে বন্ধুত্বপূর্ণ সংযোগ ও প্রোফাইল প্রদর্শন করতে।',
            'ব্যক্তিগত চ্যাট এবং ভিডিও/অডিও কল সেবা সঠিকভাবে পরিচালনা করতে।',
            'ভুয়া অ্যাকাউন্ট, প্রতারণা, হয়রানি ও ১৮+ নীতিমালা লঙ্ঘন প্রতিরোধ এবং রিপোর্ট পর্যালোচনা করতে।',
            'অ্যাপের বাগ সমাধান, নিরাপত্তা উন্নয়ন এবং ব্যবহারকারীর সহায়তা অনুরোধে উত্তর দিতে।',
            'প্রযোজ্য আইন ও Google Play নীতিমালার বাধ্যবাধকতা পূরণ করতে।',
          ],
        },
      ],
    },
    {
      id: 'photos-storage',
      number: '৫',
      title: 'প্রোফাইল ছবি ও তথ্য সংরক্ষণ',
      blocks: [
        {
          type: 'paragraph',
          text: `প্রোফাইল ছবি সংরক্ষণ ব্যবস্থা: ${f('profilePhotoStorage', 'প্রকৃত স্টোরেজ সেবা এবং ছবি কারা দেখতে পারবে তা লিখুন')}`,
        },
        {
          type: 'paragraph',
          text: `হোস্টিং ও সার্ভার অবস্থান: ${f('hostingAndServerLocation', 'ডেটাবেস/সার্ভার সেবাদাতার নাম ও দেশ/অঞ্চল লিখুন')}`,
        },
        {
          type: 'paragraph',
          text: `ব্যবহারকারী নিজে যে প্রোফাইল ছবি আপলোড করবেন তা তিনি অ্যাপ থেকে পরিবর্তন বা মুছে ফেলতে পারবেন। অ্যাকাউন্ট মুছে ফেলার অনুরোধ প্রক্রিয়াকরণ সম্পন্ন হলে সংযুক্ত প্রোফাইল ছবিও সক্রিয় সিস্টেম থেকে অপসারণ করা হবে।`,
        },
      ],
    },
    {
      id: 'chat-and-calls',
      number: '৬',
      title: 'ব্যক্তিগত চ্যাট ও ভিডিও কলের সুরক্ষা',
      blocks: [
        {
          type: 'list',
          items: [
            `চ্যাট সংরক্ষণ ও মেয়াদ: ${f('chatStorageAndRetention', 'চ্যাট সার্ভারে থাকে নাকি ডিভাইসে এবং কতদিন রাখা হয় তা লিখুন')}`,
            `নিরাপত্তা ও এনক্রিপশন: ${f('chatSecurityMethod', 'প্রকৃত ট্রানজিট বা স্টোরেজ এনক্রিপশন পদ্ধতি লিখুন; নিশ্চিত না হয়ে এন্ড-টু-এন্ড এনক্রিপশন দাবি করবেন না')}`,
            `ভিডিও কল প্রযুক্তি/SDK: ${f('videoCallProvider', 'ব্যবহৃত ভিডিও কল সেবাদাতা বা SDK-এর নাম লিখুন')}`,
            `ভিডিও কল রেকর্ডিং নীতি: ${f('videoCallRecordingPolicy', 'কল রেকর্ড হয় কি না তা স্পষ্টভাবে উল্লেখ করুন')}`,
          ],
        },
        {
          type: 'paragraph',
          text: `দয়া করে মনে রাখবেন, ইন্টারনেটের মাধ্যমে ডেটা আদান-প্রদান বা সংরক্ষণের কোনো পদ্ধতিই ১০০% ঝুঁকিমুক্ত নয়। তাই আমরা ব্যবহারকারীদের অনুরোধ করি যেন তারা অপরিচিত কারো সাথে পাসওয়ার্ড, ব্যাংক তথ্য বা অতি সংবেদনশীল ব্যক্তিগত তথ্য শেয়ার না করেন।`,
        },
      ],
    },
    {
      id: 'third-party',
      number: '৭',
      title: 'তৃতীয় পক্ষের পরিষেবা ও তথ্য ভাগাভাগি',
      blocks: [
        {
          type: 'paragraph',
          text: `আমরা ব্যবহারকারীর ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি করি না। তবে অ্যাপের কারিগরি সেবা (যেমন লগইন, ক্লাউড স্টোরেজ, পুশ নোটিফিকেশন, ভিডিও কল, বা ত্রুটি বিশ্লেষণ) চালু রাখতে সীমিত প্রয়োজনীয় তথ্য তৃতীয় পক্ষের সেবাদাতাদের সাথে বিনিময় হতে পারে।`,
        },
        {
          type: 'paragraph',
          text: `ব্যবহৃত তৃতীয় পক্ষের পরিষেবাসমূহ: ${f('thirdPartyServices', 'প্রকৃত SDK ও সেবাদাতাদের পূর্ণ তালিকা লিখুন')}`,
        },
        {
          type: 'paragraph',
          text: `অ্যানালিটিক্স ও বিজ্ঞাপন: ${f('analyticsAndAds', 'বিজ্ঞাপন বা অ্যানালিটিক্স সেবা থাকলে তা স্পষ্ট করুন, না থাকলে তা লিখুন')}`,
        },
        {
          type: 'paragraph',
          text: `আইনি বাধ্যবাধকতা: ${config.governingCountry}-এর প্রচলিত আইন, আদালতের আদেশ বা বৈধ সরকারি সংস্থার অনুরোধে প্রয়োজনীয় তথ্য প্রকাশ করার আইনি বাধ্যবাধকতা তৈরি হতে পারে।`,
        },
      ],
    },
    {
      id: 'permissions',
      number: '৮',
      title: 'অ্যাপের প্রয়োজনীয় অনুমতি (Permissions)',
      blocks: [
        {
          type: 'list',
          items: [
            'ইন্টারনেট: অ্যাপে লগইন, প্রোফাইল লোড, চ্যাট ও ভিডিও কল করার জন্য।',
            'ক্যামেরা: ভিডিও কল করার এবং স্বেচ্ছায় প্রোফাইল ছবি তোলার জন্য।',
            'মাইক্রোফোন: ভিডিও ও অডিও কলের সময় কথা বলার জন্য।',
            'ফটো/মিডিয়া অ্যাক্সেস: ডিভাইস থেকে প্রোফাইল ছবি নির্বাচন করে আপলোড করার জন্য।',
            'নোটিফিকেশন (যদি ব্যবহৃত হয়): নতুন বার্তা, ফ্রেন্ড রিকোয়েস্ট বা কল সম্পর্কে জানাতে।',
          ],
        },
        {
          type: 'paragraph',
          text: 'ব্যবহারকারী যেকোনো সময় Android ফোনের সেটিংস থেকে এই অনুমতিগুলো বন্ধ করতে পারবেন; তবে কিছু অনুমতি বন্ধ করলে সংশ্লিষ্ট ফিচার (যেমন ভিডিও কল) কাজ নাও করতে পারে।',
        },
      ],
    },
    {
      id: 'safety-moderation',
      number: '৯',
      title: 'ব্যবহারকারী সুরক্ষা, রিপোর্ট ও ব্লক নীতি',
      blocks: [
        {
          type: 'paragraph',
          text: `মডারেশন ও নিরাপত্তা ব্যবস্থা: ${f('safetyModerationMethod', 'রিপোর্ট, ব্লক ও পর্যালোচনার প্রকৃত প্রক্রিয়া লিখুন')}`,
        },
        {
          type: 'paragraph',
          text: 'হয়রানি, প্রতারণা, অশ্লীল বা অবৈধ কনটেন্ট, ঘৃণ্য বক্তব্য, ছদ্মবেশ ধারণ বা ১৮ বছরের কম বয়সী ব্যক্তির অংশগ্রহণ কঠোরভাবে নিষিদ্ধ। নিয়ম ভঙ্গ করলে কোনো পূর্ব ঘোষণা ছাড়াই অ্যাকাউন্ট সাময়িক বা স্থায়ীভাবে বন্ধ করা হতে পারে।',
        },
      ],
    },
    {
      id: 'deletion',
      number: '১০',
      title: 'অ্যাকাউন্ট ও তথ্য মুছে ফেলা (Data Deletion)',
      blocks: [
        {
          type: 'paragraph',
          text: `Google Play-এর নীতিমালা অনুসরণ করে ব্যবহারকারীরা যেকোনো সময় তাদের ${config.appName} অ্যাকাউন্ট এবং সংযুক্ত ব্যক্তিগত তথ্য মুছে ফেলার অনুরোধ করতে পারবেন।`,
        },
        {
          type: 'list',
          items: [
            `অ্যাপের ভেতর থেকে মুছে ফেলার পথ: ${f('inAppDeletionPath', 'যেমন: সেটিংস > অ্যাকাউন্ট > অ্যাকাউন্ট মুছে ফেলুন')}`,
            `ওয়েবপেজের মাধ্যমে অনুরোধ: ${f('deletionPageUrl', 'প্রকাশ্য Account Deletion ওয়েবপেজ লিংক দিন')}`,
            `ইমেইলের মাধ্যমে অনুরোধ: আপনার নিবন্ধিত ইমেইল থেকে "${config.appName} অ্যাকাউন্ট মুছে ফেলার অনুরোধ" শিরোনামে ${config.contactEmail} ঠিকানায় ইমেইল পাঠান।`,
            `প্রক্রিয়াকরণের সময়সীমা: ${f('deletionProcessingDays', 'কত কার্যদিবসের মধ্যে যাচাই ও মুছে ফেলা সম্পন্ন হবে')}`,
            `ব্যাকআপ ও আইনি সংরক্ষণ: ${f('backupRetentionDays', 'ব্যাকআপ বা আইনি লগ কতদিন পর স্থায়ীভাবে মুছে যাবে')}`,
          ],
        },
        {
          type: 'paragraph',
          text: 'অ্যাকাউন্ট মুছে ফেলার প্রক্রিয়া সম্পন্ন হলে আপনার প্রোফাইল তথ্য, প্রোফাইল ছবি এবং আমাদের সিস্টেমে সংরক্ষিত ব্যক্তিগত তথ্য স্থায়ীভাবে অপসারণ বা অজ্ঞাতনামা করা হবে—শুধুমাত্র আইনি বাধ্যবাধকতা বা অপব্যবহার প্রতিরোধের জন্য ন্যূনতম রেকর্ড সীমিত সময়ের জন্য রাখা হতে পারে (যদি প্রযোজ্য হয়)।',
        },
      ],
    },
    {
      id: 'user-rights',
      number: '১১',
      title: 'ব্যবহারকারীর অধিকারসমূহ',
      blocks: [
        {
          type: 'list',
          items: [
            'আপনার প্রোফাইল তথ্য দেখা এবং প্রয়োজনে সংশোধন/হালনাগাদ করা।',
            'অন্য ব্যবহারকারীকে ব্লক করা বা অনুপযুক্ত আচরণের বিরুদ্ধে রিপোর্ট করা।',
            'অ্যাপের অনুমতি (ক্যামেরা, মাইক্রোফোন, মিডিয়া) যেকোনো সময় প্রত্যাহার করা।',
            'আপনার অ্যাকাউন্ট ও সংযুক্ত ব্যক্তিগত তথ্য মুছে ফেলার অনুরোধ করা।',
            'এই নীতি সম্পর্কে যেকোনো প্রশ্ন বা অভিযোগের জন্য আমাদের সাথে সরাসরি যোগাযোগ করা।',
          ],
        },
      ],
    },
    {
      id: 'changes',
      number: '১২',
      title: 'এই নীতিতে পরিবর্তন',
      blocks: [
        {
          type: 'paragraph',
          text: `অ্যাপে নতুন ফিচার যুক্ত হলে, তৃতীয় পক্ষের সেবা পরিবর্তিত হলে অথবা আইনি/Google Play নীতিমালা হালনাগাদ হলে আমরা এই Privacy Policy পরিবর্তন করতে পারি। কোনো গুরুত্বপূর্ণ পরিবর্তন হলে এই পাতায় হালনাগাদ তারিখ পরিবর্তন করা হবে এবং প্রয়োজনে অ্যাপের ভেতরে নোটিশের মাধ্যমে জানানো হবে।`,
        },
      ],
    },
    {
      id: 'contact',
      number: '১৩',
      title: 'যোগাযোগের তথ্য',
      blocks: [
        {
          type: 'paragraph',
          text: 'এই গোপনীয়তা নীতি, ব্যক্তিগত তথ্য ব্যবহার, নিরাপত্তা অভিযোগ বা অ্যাকাউন্ট মুছে ফেলা সম্পর্কে যেকোনো প্রশ্ন থাকলে নিচের ঠিকানায় যোগাযোগ করুন:',
        },
        {
          type: 'list',
          items: [
            `অ্যাপ: ${config.appName} (${config.englishAppName})`,
            `মালিক ও প্রকাশক: ${config.ownerName}`,
            `ইমেইল: ${config.contactEmail}`,
            `প্রকাশ্য Privacy Policy URL: ${f('publicPolicyUrl', 'প্রকাশ্য ওয়েবপেজ URL যোগ করুন')}`,
            `দেশ/এখতিয়ার: ${f('governingCountry', 'বাংলাদেশ')}`,
          ],
        },
      ],
    },
  ];
}

export function generatePlainTextPolicy(config: PolicyConfig): string {
  const sections = buildPrivacyPolicySections(config);
  const lines: string[] = [];
  lines.push(`${config.appName} (${config.englishAppName}) — গোপনীয়তা নীতি (Privacy Policy)`);
  lines.push(`খসড়া সংস্করণ · সর্বশেষ হালনাগাদ: ${config.lastUpdated}`);
  lines.push(`মালিক: ${config.ownerName} | যোগাযোগ: ${config.contactEmail}`);
  lines.push('================================================================');
  lines.push('');

  for (const s of sections) {
    lines.push(`${s.number}. ${s.title}`);
    lines.push('----------------------------------------------------------------');
    for (const b of s.blocks) {
      if (b.type === 'paragraph' && b.text) {
        lines.push(stripTokensForText(b.text));
        lines.push('');
      } else if (b.type === 'list' && b.items) {
        for (const item of b.items) {
          lines.push(`- ${stripTokensForText(item)}`);
        }
        lines.push('');
      }
    }
  }

  return lines.join('\n').trim();
}

export function generateMarkdownPolicy(config: PolicyConfig): string {
  const sections = buildPrivacyPolicySections(config);
  const lines: string[] = [];
  lines.push(`# ${config.appName} (${config.englishAppName}) — গোপনীয়তা নীতি (Privacy Policy)`);
  lines.push('');
  lines.push(`> **খসড়া সতর্কতা:** প্রকাশের আগে সব \`[পূরণ করুন: ...]\` অংশ আসল ও যাচাইকৃত তথ্য দিয়ে প্রতিস্থাপন করুন।`);
  lines.push('');

  for (const s of sections) {
    lines.push(`## ${s.number}. ${s.title}`);
    lines.push('');
    for (const b of s.blocks) {
      if (b.type === 'paragraph' && b.text) {
        lines.push(stripTokensForText(b.text));
        lines.push('');
      } else if (b.type === 'list' && b.items) {
        for (const item of b.items) {
          lines.push(`- ${stripTokensForText(item)}`);
        }
        lines.push('');
      }
    }
  }

  return lines.join('\n').trim();
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTextWithPlaceholderHtml(raw: string): string {
  const escaped = escapeHtml(raw);
  return escaped.replace(
    /\[\[FIELD:[^|]+\|([^\]]+)\]\]/g,
    '<span class="todo">[পূরণ করুন: $1]</span>'
  );
}

export function generateStandalonePrivacyHtml(config: PolicyConfig): string {
  const sections = buildPrivacyPolicySections(config);
  const sectionsHtml = sections
    .map((s) => {
      const inner = s.blocks
        .map((b) => {
          if (b.type === 'paragraph' && b.text) {
            return `<p>${formatTextWithPlaceholderHtml(b.text)}</p>`;
          }
          if (b.type === 'list' && b.items) {
            const items = b.items.map((i) => `<li>${formatTextWithPlaceholderHtml(i)}</li>`).join('\n');
            return `<ul>\n${items}\n</ul>`;
          }
          return '';
        })
        .join('\n');
      return `<section id="${escapeHtml(s.id)}">\n<h2>${escapeHtml(s.number)}. ${escapeHtml(s.title)}</h2>\n${inner}\n</section>`;
    })
    .join('\n\n');

  return `<!doctype html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(config.appName)} (${escapeHtml(config.englishAppName)}) - গোপনীয়তা নীতি</title>
  <meta name="description" content="${escapeHtml(config.appName)} অ্যাপের গোপনীয়তা নীতি (Privacy Policy) এবং তথ্য সুরক্ষা নির্দেশিকা।" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 2rem 1rem 4rem;
      font-family: 'Hind Siliguri', system-ui, -apple-system, sans-serif;
      background: #faf9f6;
      color: #1c1917;
      line-height: 1.75;
    }
    main {
      max-width: 760px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e7e5e4;
      border-radius: 14px;
      padding: 2.5rem 2rem;
    }
    header {
      border-bottom: 1px solid #e7e5e4;
      padding-bottom: 1.5rem;
      margin-bottom: 2rem;
    }
    .kicker { font-size: 0.85rem; color: #0f6b52; font-weight: 600; margin: 0 0 0.5rem; }
    h1 {
      font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;
      font-size: clamp(1.6rem, 3vw, 2.1rem);
      line-height: 1.3;
      margin: 0 0 0.5rem;
    }
    .meta { font-size: 0.9rem; color: #57534e; margin: 0; }
    section { margin-bottom: 2rem; }
    h2 {
      font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;
      font-size: 1.25rem;
      color: #0c0a09;
      margin: 0 0 0.75rem;
      padding-bottom: 0.35rem;
      border-bottom: 1px solid #f5f5f4;
    }
    p { margin: 0 0 0.85rem; color: #292524; }
    ul { margin: 0 0 1rem; padding-left: 1.4rem; color: #292524; }
    li { margin-bottom: 0.45rem; }
    .todo { background: #fef3c7; color: #92400e; padding: 0.1rem 0.35rem; border-radius: 4px; font-weight: 500; }
    footer {
      border-top: 1px solid #e7e5e4;
      padding-top: 1.25rem;
      margin-top: 2.5rem;
      font-size: 0.85rem;
      color: #57534e;
    }
    @media (max-width: 600px) {
      main { padding: 1.5rem 1.15rem; }
    }
  </style>
</head>
<body>
  <main>
    <header>
      <p class="kicker">${escapeHtml(config.appCategory)} · ${escapeHtml(config.platform)} · বয়সসীমা ${escapeHtml(config.minimumAge)}</p>
      <h1>${escapeHtml(config.appName)} (${escapeHtml(config.englishAppName)}) — গোপনীয়তা নীতি</h1>
      <p class="meta">মালিক: ${escapeHtml(config.ownerName)} · যোগাযোগ: ${escapeHtml(config.contactEmail)} · সর্বশেষ হালনাগাদ: ${escapeHtml(config.lastUpdated)}</p>
    </header>
    ${sectionsHtml}
    <footer>
      <p>© ${new Date().getFullYear()} ${escapeHtml(config.appName)} (${escapeHtml(config.englishAppName)}) · ${escapeHtml(config.ownerName)}</p>
    </footer>
  </main>
</body>
</html>`;
}

export function generateStandaloneDeletionHtml(config: PolicyConfig): string {
  const inAppPath = config.inAppDeletionPath.trim()
    ? escapeHtml(config.inAppDeletionPath.trim())
    : '<span class="todo">[পূরণ করুন: অ্যাপের ভেতরে অ্যাকাউন্ট মুছে ফেলার পথ]</span>';
  const days = config.deletionProcessingDays.trim()
    ? escapeHtml(config.deletionProcessingDays.trim())
    : '<span class="todo">[পূরণ করুন: যেমন ৭–১৫ কার্যদিবস]</span>';
  const backup = config.backupRetentionDays.trim()
    ? escapeHtml(config.backupRetentionDays.trim())
    : '<span class="todo">[পূরণ করুন: ব্যাকআপ থেকে মুছে যাওয়ার সময়সীমা]</span>';

  return `<!doctype html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(config.appName)} - অ্যাকাউন্ট ও তথ্য মুছে ফেলার নির্দেশিকা</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    body { margin: 0; padding: 2rem 1rem 4rem; font-family: 'Hind Siliguri', sans-serif; background: #faf9f6; color: #1c1917; line-height: 1.75; }
    main { max-width: 720px; margin: 0 auto; background: #fff; border: 1px solid #e7e5e4; border-radius: 14px; padding: 2.25rem 2rem; }
    h1, h2 { font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif; }
    h1 { font-size: 1.75rem; margin: 0 0 0.5rem; }
    h2 { font-size: 1.2rem; margin: 1.75rem 0 0.6rem; border-bottom: 1px solid #f5f5f4; padding-bottom: 0.3rem; }
    .meta { color: #57534e; font-size: 0.9rem; margin: 0 0 1.5rem; }
    .todo { background: #fef3c7; color: #92400e; padding: 0.1rem 0.35rem; border-radius: 4px; }
    a.btn { display: inline-block; margin-top: 0.5rem; background: #0f6b52; color: #fff; text-decoration: none; padding: 0.6rem 1.1rem; border-radius: 8px; font-weight: 600; }
    ul { padding-left: 1.35rem; }
    li { margin-bottom: 0.45rem; }
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(config.appName)} (${escapeHtml(config.englishAppName)}) — অ্যাকাউন্ট ও তথ্য মুছে ফেলা</h1>
    <p class="meta">মালিক: ${escapeHtml(config.ownerName)} · যোগাযোগ: ${escapeHtml(config.contactEmail)}</p>

    <h2>১. অ্যাপের ভেতর থেকে অ্যাকাউন্ট মুছে ফেলা</h2>
    <p>আপনি সরাসরি অ্যাপের ভেতর থেকেই নিজের অ্যাকাউন্ট মুছে ফেলতে পারবেন: ${inAppPath}</p>

    <h2>২. অ্যাপ ছাড়াই ইমেইলের মাধ্যমে অনুরোধ</h2>
    <p>আপনার কাছে অ্যাপটি ইনস্টল না থাকলে নিবন্ধিত ইমেইল ঠিকানা বা অ্যাকাউন্ট শনাক্তকারী তথ্য উল্লেখ করে আমাদের ইমেইল পাঠান।</p>
    <p><a class="btn" href="mailto:${escapeHtml(config.contactEmail)}?subject=${encodeURIComponent(`${config.appName} অ্যাকাউন্ট মুছে ফেলার অনুরোধ`)}">ইমেইল পাঠান: ${escapeHtml(config.contactEmail)}</a></p>

    <h2>৩. কী তথ্য মুছে ফেলা হবে ও সময়সীমা</h2>
    <ul>
      <li>প্রোফাইল তথ্য (নাম, বায়ো, বয়স/লিঙ্গ সংক্রান্ত তথ্য)।</li>
      <li>আপলোড করা প্রোফাইল ছবি।</li>
      <li>সিস্টেমে সংরক্ষিত ব্যক্তিগত চ্যাট ও যোগাযোগ সংক্রান্ত তথ্য (অ্যাপের প্রকৃত নীতি অনুযায়ী)।</li>
      <li>অনুরোধ প্রক্রিয়াকরণের সময়সীমা: ${days}</li>
      <li>ব্যাকআপ বা আইনি লগ সংরক্ষণ: ${backup}</li>
    </ul>
  </main>
</body>
</html>`;
}
