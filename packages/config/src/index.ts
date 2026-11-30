export type Type_Config = {
  readonly email: string;
  readonly domain: string;
  readonly storeLinks: {
    readonly googlePlay: {
      readonly label: string;
      readonly href: string;
    };
  };
  readonly socialLinks: readonly {
    readonly label: string;
    readonly href: string;
  }[];
};

export const Config = {
  email: 'healthkoins@gmail.com',
  domain: 'healthkoins.com',
  storeLinks: {
    googlePlay: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.healthcoins.app'
    }
  },
  socialLinks: [
    { label: 'Twitter / X', href: 'https://x.com/healthkoins' },
    { label: 'Instagram', href: 'https://www.instagram.com/healthkoins' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/healthkoins'
    }
  ]
} as const satisfies Type_Config;
