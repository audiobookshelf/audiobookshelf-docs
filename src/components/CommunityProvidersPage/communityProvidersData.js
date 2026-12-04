// Project entries require a name, repository URL, and short description.
// Add hostedOptions when community members host this provider. Each hosted
// option requires a name, one or more labeled endpoint URLs, auth, contact
// label and URL, and notes. Add another endpoint to an option when it shares
// the same host and setup information; add another option for a different host.
export const communityProviders = [
  {
    name: 'abs-tract',
    repository: 'https://github.com/ahobsonsayers/abs-tract',
    notes: 'Provides Goodreads and Kindle metadata',
  },
  {
    name: 'lubimyczytac-abs',
    repository: 'https://github.com/lakafior/lubimyczytac-abs',
    notes: 'Provides Lubimyczytac (biggest Polish site about books) metadata',
  },
  {
    name: 'audioteka-abs',
    repository: 'https://github.com/lakafior/audioteka-abs',
    notes: 'Provides Audioteka metadata (supports Polish and Czech)',
  },
  {
    name: 'abs-agg',
    repository: 'https://github.com/vito0912/abs-agg',
    notes:
      'Provides metadata from ARD Audiothek, Audible, AudioSilo Meta, Audioteka, Big Finish, BookBeat, Deezer, Die drei ???, ElevenReader, Goodreads, Graphic Audio, Hardcover, LibriVox, Libro.fm, Local catalog, Nextory, OverDrive, Podium Entertainment, Skoobe, Soundbooth Theater, The StoryGraph, and Storytel.',
    hostedOptions: [
      {
        name: 'abs-agg',
        endpoints: [
          {label: 'ARD Audiothek', url: 'https://provider.vito0912.de/ardaudiothek'},
          {label: 'AudioSilo Meta', url: 'https://provider.vito0912.de/audiosilo'},
          {
            label: 'Audioteka (Polish)',
            url: 'https://provider.vito0912.de/audioteka/lang:pl',
          },
          {label: 'Big Finish', url: 'https://provider.vito0912.de/bigfinish'},
          {
            label: 'BookBeat (Austria)',
            url: 'https://provider.vito0912.de/bookbeat/market:austria',
          },
          {label: 'ElevenReader', url: 'https://provider.vito0912.de/elevenreader'},
          {label: 'Goodreads', url: 'https://provider.vito0912.de/goodreads'},
          {label: 'Graphic Audio', url: 'https://provider.vito0912.de/graphicaudio'},
          {label: 'Hardcover', url: 'https://provider.vito0912.de/hardcover'},
          {label: 'Nextory', url: 'https://provider.vito0912.de/nextory'},
          {label: 'Podium Entertainment', url: 'https://provider.vito0912.de/podium'},
          {
            label: 'Soundbooth Theater',
            url: 'https://provider.vito0912.de/soundbooththeater',
          },
          {
            label: 'Storytel (English)',
            url: 'https://provider.vito0912.de/storytel/language:en',
          },
        ],
        auth: 'abs',
        contact: {label: 'Vito0912 on GitHub', url: 'https://github.com/Vito0912'},
        notes: 'Each provider may accept different optional parameters.',
        documentationUrl:
          'https://github.com/Vito0912/abs-agg/blob/main/Providers.md',
      },
    ],
  },
  {
    name: 'abs-storytel',
    repository: 'https://github.com/Revisor01/abs-storytel-provider',
    notes: 'Provides Storytel metadata',
  },
  {
    name: 'abs-opds',
    repository: 'https://github.com/DeXP/abs-opds',
    notes:
      'OPDS books catalog for sources including Flibusta and inxp-web. Does not provide reading progress sync.',
  },
  {
    name: 'abs-audioknihi',
    repository: 'https://github.com/DeXP/abs-audioknihi',
    notes:
      'Provides AudioKnihi metadata, including AI-generated covers and descriptions in Belarusian.',
    hostedOptions: [
      {
        name: 'abs-audioknihi-by',
        endpoints: [
          {label: 'AudioKnihi Belarus', url: 'http://abs-audioknihi-by.dexp.in'},
        ],
        auth: 'none',
        contact: {label: 'DeXP on GitHub', url: 'https://github.com/DeXP'},
        notes: 'Please set up your own instance if you can; traffic is highly limited.',
      },
    ],
  },
  {
    name: 'Abs-Ximalaya',
    repository: 'https://github.com/shanyan-wcx/Abs-Ximalaya',
    notes: 'Provides Ximalaya (喜马拉雅) metadata',
  },
  {
    name: 'abs-ranobedb',
    repository: 'https://github.com/kennethsible/abs-ranobedb',
    notes: 'Provides RanobeDB metadata for Japanese light novels',
  },
  {
    name: 'abs-czech-metadata',
    repository: 'https://github.com/stecik/audiobookshelf_czech_metadata',
    notes:
      'Provides Czech metadata from sources including Audiolibrix and Audioteka.',
  },
  {
    name: 'abs-metadata-podium',
    repository: 'https://github.com/lkiesow/abs-metadata-podium',
    notes: 'Provides metadata and cover images from Podium Entertainment',
  },
  {
    name: 'audiosilo-meta',
    repository: 'https://github.com/kodestar/audiosilo-meta',
    notes:
      'Provides metadata from AudioSilo Meta, an open-source community audiobook database (CC0) with narrators, series, and chapters as first-class data. Its provider endpoint is built into the metaserve API server and can be self-hosted.',
    hostedOptions: [
      {
        name: 'AudioSilo Meta',
        endpoints: [
          {label: 'AudioSilo Meta', url: 'https://meta.audiosilo.app/abs'},
        ],
        auth: 'none',
        contact: {label: 'KodeStar on GitHub', url: 'https://github.com/KodeStar'},
        notes: 'Open-source community audiobook database (CC0).',
        documentationUrl: 'https://meta.audiosilo.app/audiobookshelf',
      },
    ],
  },
];
