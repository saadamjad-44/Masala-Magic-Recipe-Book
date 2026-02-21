import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Masala Magic Recipe Book',
  tagline: '50 Delicious Recipes for Every Occasion',
  favicon: 'img/favicon.ico',

  url: 'https://saadamjad-44.github.io',
  baseUrl: '/Masala-Magic-Recipe-Book/',
  trailingSlash: false,

  organizationName: 'saadamjad-44',
  projectName: 'Masala-Magic-Recipe-Book',

  onBrokenLinks: 'ignore',
  onBrokenMarkdownLinks: 'ignore',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Masala Magic',
      logo: {
        alt: 'Masala Magic Logo',
        src: 'img/logo.png',
      },
      items: [
        { to: '/', label: 'Home', position: 'left' },
        { to: '/breakfast', label: 'Breakfast', position: 'left' },
        { to: '/lunch', label: 'Lunch', position: 'left' },
        { to: '/dinner', label: 'Dinner', position: 'left' },
        { to: '/desserts', label: 'Desserts', position: 'left' },
        { to: '/snacks', label: 'Snacks', position: 'left' },
        { to: '/drinks', label: 'Drinks', position: 'left' },
        {
          href: 'https://github.com/saadamjad-44/Masala-Magic-Recipe-Book',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Categories',
          items: [
            { label: 'Breakfast', to: '/breakfast' },
            { label: 'Lunch', to: '/lunch' },
            { label: 'Dinner', to: '/dinner' },
            { label: 'Desserts', to: '/desserts' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Snacks', to: '/snacks' },
            { label: 'Drinks', to: '/drinks' },
            {
              label: 'GitHub',
              href: 'https://github.com/saadamjad-44/Masala-Magic-Recipe-Book',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Masala Magic Recipe Book. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
