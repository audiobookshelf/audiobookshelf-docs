// App fields:
// Required:
// - name: app name, used as the card title and list key.
// - platforms: array of platform names shown on the card and used by the platform filter.
// - href: URL opened when the card is selected.
// - description: short summary shown on the card.
// - tags: array of media types. Valid options are 'Audiobooks', 'Podcasts', or 'Ebooks'; shown as icons
//   and used by the media type filter.
// Optional:
// - auth: object describing supported authentication methods. Each method is a key
//   whose value is true, except oidc, which requires its app-specific redirectUri.
//   Never use 'audiobookshelf://oauth', which belongs to the official app.
export const communityApps = [
  {
    name: 'plappa',
    auth: {oidc: {redirectUri: 'plappa://oauth'}},
    platforms: ['iOS', 'iPadOS'],
    href: 'https://plappa.me/',
    tags: ['Audiobooks', 'Podcasts'],
    description:
      'Audiobook/Podcast client for Jellyfin and AudioBookShelf, written in Swift/SwiftUI.',
  },
  {
    name: 'Still',
    auth: {oidc: {redirectUri: 'stillapp://oauth'}},
    platforms: ['iOS', 'iPadOS', 'watchOS', 'macOS'],
    href: 'https://still.宙.space',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description: 'A clean, native Apple client for your Audiobookshelf library, bringing together audiobooks, ebooks, and podcasts with offline downloads, cross-device sync, time-synced transcripts, ebook read-along, CarPlay, widgets, Shortcuts, and a standalone Apple Watch app.',
  },
  {
    name: 'SoundLeaf',
    auth: {oidc: {redirectUri: 'soundleaf://oauth'}},
    platforms: ['iOS', 'iPadOS', 'macOS'],
    href: 'https://soundleafapp.com/',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'A native Audiobookshelf client for iPhone, iPad, and Mac. Listen to audiobooks and podcasts with CarPlay, offline downloads, a drag-to-reorder queue, sleep timer, chapter navigation, and automatic progress sync, all wrapped in a polished, native iOS design.',
  },
  {
    name: 'yaabsa',
    auth: {
      oidc: {redirectUri: 'yaabsa://oauth'},
      apiKey: true,
    },
    platforms: ['Android', 'AAOS', 'wearOS', 'Windows', 'Linux', 'Web', 'iOS', 'iPadOS', 'macOS'],
    href: 'https://github.com/Vito0912/yaabsa/',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description:
      'A responsive client for mobile, desktop, cars and watch (alpha) for listening or managing. A complete replacement for the ABS web app. It includes unique features like synced annotations for ebooks, subtitles and whispersync-like support for EPUB Media 3.',
  },
  {
    name: 'Harmshelf',
    platforms: ['HarmonyOS'],
    href: 'https://github.com/shanyan-wcx/Harmshelf',
    tags: ['Audiobooks', 'Podcasts'],
    description:
      'A native Audiobookshelf client for HarmonyOS, supporting mobile phones, tablets, and PC/2in1.',
  },
  {
    name: 'Lissen',
    auth: {oidc: {redirectUri: 'lissen://oauth'}},
    platforms: ['Android'],
    href: 'https://github.com/GrakovNe/lissen-android',
    tags: ['Audiobooks', 'Podcasts'],
    description:
      'A clean, minimalistic Audiobookshelf client for Android and Android Auto. Stream or download audiobooks and podcasts, with cloud sync of progress across devices.',
  },
  {
    name: 'AudioBooth',
    auth: {
      oidc: {redirectUri: 'audiobooth://oauth'},
      apiKey: true,
    },
    platforms: ['iOS', 'iPadOS', 'watchOS', 'macOS'],
    href: 'https://github.com/AudioBooth/AudioBooth',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description: 'A free and open source native client packed with features, including offline downloads, CarPlay, widgets, and more.'
  },
  {
    name: 'Storii',
    auth: {oidc: {redirectUri: 'storii://oauth'}},
    platforms: ['Android'],
    href: 'https://github.com/likhithpraveenk/storii',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'Storii is an abs client that focuses on a clean user experience and maintainable architecture, written in flutter.'
  },
  {
    name: 'Absorb',
    auth: {
      oidc: {redirectUri: 'absorb://oauth'},
      apiKey: true,
    },
    platforms: ['Android', 'iOS', 'iPadOS'],
    href: 'https://github.com/pounat/absorb',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description: 'A free Audiobookshelf client for Android and iOS built around swipeable book cards, packed with features like server management, read along via transcription matching or EPUB3 media overlays, and more.'
  },
  {
    name: 'Auribook',
    platforms: ['watchOS'],
    href: 'https://auribook.jminke.com',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'A standalone Apple Watch (watchOS) client designed for downloading your audiobooks and podcasts directly on your wrist, without any iPhone. Perfect for doing sports and for kids having only an Apple Watch.'
  },
  {
    name: 'Voca',
    platforms: ['iOS', 'iPadOS', 'watchOS', 'tvOS', 'Android'],
    href: 'https://voca.velosec.au',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description:
      'A native audiobook and podcast player for iPhone, iPad, Apple Watch, Apple TV, and Android. Includes CarPlay and Android Auto, offline downloads, chapter navigation, a sleep timer, and extras support for ePubs and PDFs.',
  },
  {
    name: 'Verbara',
    platforms: ['iOS', 'iPadOS'],
    href: 'https://verbara.app',
    tags: ['Podcasts'],
    description: 'Verbara is a podcast app for Plex, Audiobookshelf and RSS. Store your shows in one library with smart download, transcription, ad detection, metadata correction and more.'
  },
  {
    name: 'absigami',
    auth: {oidc: {redirectUri: 'absigami://oauth'}},
    platforms: ['Linux', 'Android'],
    href: 'https://gitlab.com/13werwolf13/absigami',
    tags: ['Audiobooks', 'Ebooks'],
    description: '3rd party KDE Kirigami desktop client for Audiobookshelf.',
  },
  {
    name: 'ShelfPod',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    href: 'https://github.com/Ryziii/ShelfPod-community',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'Seamlessly pick up where you left off across iPhone, iPad, and Mac, with a polished UI and refined podcast library.',
  },
  {
    name: 'Inkshelf',
    platforms: ['Web'],
    href: 'https://github.com/thomaslazar/inkshelf',
    tags: ['Ebooks'],
    description: 'A thin, server-rendered web client with near-zero JavaScript, built for the weak browsers on e-ink e-readers. Runs as a sidecar container next to Audiobookshelf: browse and search your libraries, download ebooks, or convert CBZ/CBR comics on demand into a device-sized, fixed-layout EPUB.',
  },
  {
    name: 'Lorecaster',
    platforms: ['iOS', 'iPadOS', 'watchOS'],
    href: 'https://hyperscribe.co/lorecaster/',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'Native iPhone and iPad client for Audiobookshelf, with Apple Watch playback controls. Streaming is free. CarPlay, progress sync, collections, playlists, series grouping, chapters, sleep timer, and offline downloads.',
  },
  {
    name: 'Tonspur',
    auth: {oidc: {redirectUri: 'tonspur://oauth'}},
    platforms: ['iOS', 'iPadOS', 'watchOS', 'macOS'],
    href: 'https://tonspur.app',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description: 'Inspired by Apple Music, Tonspur is an opinionated client supporting large libraries, multiple servers, CarPlay, Shortcuts, widgets and more.',
  },
  {
    name: 'Unpaged',
    auth: {apiKey: true},
    platforms: ['iOS'],
    href: 'https://andreibalu.github.io/Ebooker/',
    tags: ['Audiobooks'],
    description: 'A native iPhone audiobook player for your Audiobookshelf server, your own audio files and free LibriVox classics. Stream or download audiobooks for offline listening, browse series, collections, authors and narrators, and sync listening progress back to your server. Supports username/password login and API keys. Podcast libraries are not supported.',
  },
  {
    name: 'Audiobooklet',
    auth: {apiKey: true},
    platforms: ['Linux'],
    href: 'https://github.com/gdr-aislop/audiobooklet',
    tags: ['Audiobooks'],
    description: 'An audiobook player for Linux phones. Offline-first. Phosh/Adwaita/GTK/Rust.',
  },
  {
    name: 'Audiobook Player: MP3 M4A M4B',
    platforms: ['iOS', 'iPadOS'],
    href: 'https://apps.apple.com/app/id6758897043',
    tags: ['Audiobooks'],
    description: 'A native audiobook player for iPhone and iPad with Audiobookshelf support. Stream or download books for offline listening, sync listening progress with your server, and listen with CarPlay. Also supports local files, Put.io, and WebDAV.',
  },
  {
    name: 'PoRaBar',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    href: 'https://porabar.com',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'A menu bar player for Mac with a companion iPhone and iPad app. It combines your Audiobookshelf library with internet radio, podcasts and YouTube livestreams in one player, with progress synced back to the server, chapter navigation, a sleep timer, an up next queue, and handoff between Mac and iPhone.',
  },
  {
    name: 'JustRead',
    auth: {oidc: {redirectUri: 'justread://oauth'}},
    platforms: ['iOS', 'iPadOS'],
    href: 'https://justread.app/',
    tags: ['Audiobooks', 'Ebooks'],
    description: 'An EPUB, PDF and comic reader with an audiobook player. Downloads audiobooks and ebooks from Audiobookshelf for offline use, syncs progress and bookmarks with the server, and Listen & Read follows the ebook along with its audiobook. Paid, with 14 days free.',
  },
  {
    name: 'Squabble Inn',
    platforms: ['iOS', 'Android', 'Web'],
    href: 'https://www.squabbleinn.com/',
    tags: ['Audiobooks'],
    description: 'A social audiobook app for listening with friends without spoilers. Form a private guild of up to 6, listen at your own pace, and leave comments pinned to a timestamp that stay hidden until each guildmate reaches that moment. Also a full Audiobookshelf client with offline downloads, a sleep timer, bookmarks, and listening progress reported back to your server.',
  },
  {
    name: 'WatchAmp',
    platforms: ['watchOS'],
    href: 'https://apps.apple.com/us/app/watchamp-for-plex-jellyfin/id6761737569',
    tags: ['Audiobooks'],
    description: 'A native Apple Watch player for Audiobookshelf, Navidrome, OpenSubsonic, Plex and Jellyfin. Stream or download for phone-free listening, with browsing, search, playlists and playback controls.',
  },
  {
    name: 'SonaWave',
    platforms: ['Android', 'HarmonyOS', 'Linux', 'macOS', 'Windows'],
    href: 'https://music.http5.cn/?lang=en',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'An independent, cross-platform audio player with Audiobookshelf support. Browse audiobooks and podcasts, navigate chapters and episodes, and sync listening progress with your server.',
  },
  {
    name: 'TomeShelf',
    platforms: ['Linux', 'iOS', 'iPadOS', 'macOS'],
    href: 'https://github.com/Tuareg0xFFFF/TomeShelf-PUB-',
    tags: ['Audiobooks', 'Podcasts'],
    description: 'An advanced native client for iPhone, iPad, Mac and Linux. On Linux, a desktop app and a terminal app with cover images share one background service. Offline downloads, podcast discovery, sleep timer and progress sync. Free on all platforms. On Apple devices, downloads and the Offline Library are an optional one-time purchase.',
  },
  {
    name: 'Voice Audiobook Player',
    platforms: ['Android'],
    href: 'https://voice.woitaschek.de/audiobookshelf/',
    tags: ['Audiobooks'],
    description:
      'Voice brings audiobooks from your phone and your server together in one library. Stream or download server books and sync your progress and bookmarks. Free and open source.',
  },
  {
    name: 'Whirr',
    auth: {
      oidc: {redirectUri: 'whirr://oauth'},
      apiKey: true,
    },
    platforms: ['iOS', 'iPadOS', 'watchOS'],
    href: 'https://whirrapp.uk',
    tags: ['Audiobooks', 'Podcasts', 'Ebooks'],
    description: 'A native Swift client for iPhone, iPad and Apple Watch, with everything you\'d expect from other clients plus RSS podcast following without a server, on-device ad skipping, and podcast management across RSS and your Audiobookshelf server. Completely free and open source.',
  },
];
