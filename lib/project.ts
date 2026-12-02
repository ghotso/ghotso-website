// Central facts about the HAS-pCloud-Backup integration and its maker.
export const SITE_URL = 'https://ghotso.dev';

export const project = {
  name: 'pCloud Backup for Home Assistant',
  shortName: 'HAS-pCloud-Backup',
  owner: 'ghotso',
  repo: 'HAS-pCloud-Backup',
  repoUrl: 'https://github.com/ghotso/HAS-pCloud-Backup',
  releasesUrl: 'https://github.com/ghotso/HAS-pCloud-Backup/releases',
  issuesUrl: 'https://github.com/ghotso/HAS-pCloud-Backup/issues',
  setupGifUrl:
    'https://github.com/ghotso/HAS-pCloud-Backup/blob/main/docs/screenshots/auth_flow.gif',
  // Home Assistant 2026.11+ ships HACS built in as the Marketplace
  marketplaceUrl:
    'https://my.home-assistant.io/redirect/marketplace_repository/?owner=ghotso&repository=HAS-pCloud-Backup&category=integration',
  // Older Home Assistant versions with the separate HACS integration
  legacyHacsUrl:
    'https://my.home-assistant.io/redirect/hacs_repository/?owner=ghotso&repository=HAS-pCloud-Backup',
  manifestPath: 'config/custom_components/pcloud_backup/manifest.json',
  defaultFolder: '/HomeAssistant/Backups',
} as const;

export const links = {
  github: 'https://github.com/ghotso',
  sponsor: 'https://github.com/sponsors/ghotso',
  linkedin: 'https://www.linkedin.com/in/mguggenbichler',
  x: 'https://x.com/ghotso_dev',
  email: 'contact@ghotso.dev',
} as const;

// Keys map to messages under features.items.<key>; icon names map to components/ui/Icon.tsx
export const features = [
  { key: 'native', icon: 'home', wide: true },
  { key: 'oauth', icon: 'key', wide: false },
  { key: 'region', icon: 'globe', wide: false },
  { key: 'uploads', icon: 'cloudUpload', wide: false },
  { key: 'encrypted', icon: 'shield', wide: false },
  { key: 'manage', icon: 'archive', wide: false },
  { key: 'sensors', icon: 'activity', wide: false },
] as const;

export const sensors = [
  'sensor.remote_backup_count',
  'sensor.last_remote_backup',
  'sensor.last_sync_status',
  'sensor.free_space',
  'sensor.used_space_by_backups',
  'sensor.account_used_space',
] as const;
