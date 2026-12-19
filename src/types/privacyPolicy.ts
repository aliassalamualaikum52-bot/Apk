export interface PolicyConfig {
  appName: string;
  englishAppName: string;
  ownerName: string;
  contactEmail: string;
  appCategory: string;
  platform: string;
  minimumAge: string;
  effectiveDate: string;
  lastUpdated: string;
  publicPolicyUrl: string;
  deletionPageUrl: string;
  // Data collection specifics (leave blank if not finalized so no fake claims are published)
  collectedAccountFields: string;
  profilePhotoStorage: string;
  chatStorageAndRetention: string;
  chatSecurityMethod: string;
  videoCallProvider: string;
  videoCallRecordingPolicy: string;
  thirdPartyServices: string;
  analyticsAndAds: string;
  hostingAndServerLocation: string;
  inAppDeletionPath: string;
  deletionProcessingDays: string;
  backupRetentionDays: string;
  safetyModerationMethod: string;
  governingCountry: string;
}

export interface PolicyFieldMeta {
  key: keyof PolicyConfig;
  label: string;
  placeholder: string;
  helper: string;
  section: 'basic' | 'storage' | 'communication' | 'thirdparty' | 'deletion' | 'safety';
  multiline?: boolean;
  requiredForFinal: boolean;
}

export interface ChecklistItem {
  id: string;
  group: string;
  title: string;
  detail: string;
  officialUrl?: string;
  officialLabel?: string;
}

export type AppView = 'policy' | 'editor' | 'deletion' | 'checklist';
