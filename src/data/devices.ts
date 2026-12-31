export type DeviceRecord = {
  id: string; manufacturer: string; name: string; releaseYear: number | null;
  category: string; processor: string | null; gpu: string | null;
  displayInches: number | null; resolution: string | null; refreshHz: number | null;
  ramGb: number | number[] | null; batteryMah: number | null; osAtLaunch: string | null;
  sources: { url: string; type: string; fields: string[]; accessed?: string; variant?: string }[];
  notes: string; variant: string | null; conflicts: { field: string; values: string[]; resolution: string }[];
};

export const devices: DeviceRecord[] = [
  {
    "id": "apple-iphone-se-3",
    "manufacturer": "apple",
    "name": "iPhone SE (3rd generation)",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Apple A15 Bionic",
    "gpu": "4-core GPU",
    "displayInches": 4.7,
    "resolution": "1334x750",
    "refreshHz": null,
    "ramGb": [
      4
    ],
    "batteryMah": 2018,
    "osAtLaunch": "iOS 15.4",
    "sources": [
      {
        "url": "https://support.apple.com/en-ie/111866",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_SE_(3rd_generation)",
        "type": "secondary",
        "fields": [
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-11",
    "manufacturer": "apple",
    "name": "iPhone 11",
    "releaseYear": 2019,
    "category": "flagship",
    "processor": "Apple A13 Bionic",
    "gpu": "4-core GPU",
    "displayInches": 6.1,
    "resolution": "1792x828",
    "refreshHz": null,
    "ramGb": [
      4
    ],
    "batteryMah": 3110,
    "osAtLaunch": "iOS 13",
    "sources": [
      {
        "url": "https://support.apple.com/en-am/111865",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "gpu"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_11",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-12",
    "manufacturer": "apple",
    "name": "iPhone 12",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Apple A14 Bionic",
    "gpu": "4-core GPU",
    "displayInches": 6.1,
    "resolution": "2532x1170",
    "refreshHz": null,
    "ramGb": [
      4
    ],
    "batteryMah": 2815,
    "osAtLaunch": "iOS 14.1",
    "sources": [
      {
        "url": "https://support.apple.com/en-gb/111876",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "gpu"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_12",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-13",
    "manufacturer": "apple",
    "name": "iPhone 13",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": "4-core GPU",
    "displayInches": 6.1,
    "resolution": "2532x1170",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3227,
    "osAtLaunch": "iOS 15",
    "sources": [
      {
        "url": "https://support.apple.com/en-my/111872",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_13",
        "type": "secondary",
        "fields": [
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-14",
    "manufacturer": "apple",
    "name": "iPhone 14",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": "5-core GPU",
    "displayInches": 6.1,
    "resolution": "2532x1170",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 3279,
    "osAtLaunch": "iOS 16",
    "sources": [
      {
        "url": "https://support.apple.com/en-bh/111850",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_14",
        "type": "secondary",
        "fields": [
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-15",
    "manufacturer": "apple",
    "name": "iPhone 15",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Apple A16 Bionic",
    "gpu": "5-core GPU",
    "displayInches": 6.1,
    "resolution": "2556x1179",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 3349,
    "osAtLaunch": "iOS 17",
    "sources": [
      {
        "url": "https://support.apple.com/en-ng/111831",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_15",
        "type": "secondary",
        "fields": [
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-16",
    "manufacturer": "apple",
    "name": "iPhone 16",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Apple A18",
    "gpu": "5-core GPU",
    "displayInches": 6.1,
    "resolution": "2556x1179",
    "refreshHz": 60,
    "ramGb": [
      8
    ],
    "batteryMah": 3561,
    "osAtLaunch": "iOS 18",
    "sources": [
      {
        "url": "https://support.apple.com/en-bh/121029",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/IPhone_16",
        "type": "secondary",
        "fields": [
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Refresh rate not listed on the fetched pages.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-7a",
    "manufacturer": "google",
    "name": "Pixel 7a",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Google Tensor G2",
    "gpu": "Mali-G710 MP7",
    "displayInches": 6.1,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4385,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Pixel_7a",
        "type": "secondary",
        "fields": [
          "gpu"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. batteryMah is the typical value.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-8a",
    "manufacturer": "google",
    "name": "Pixel 8a",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Google Tensor G3",
    "gpu": "Mali-G715 MP7",
    "displayInches": 6.1,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4492,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Google_Tensor",
        "type": "secondary",
        "fields": [
          "gpu"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. batteryMah is the typical value. GPU is taken from the Tensor G3 chip listing, not a Pixel 8a page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-9",
    "manufacturer": "google",
    "name": "Pixel 9",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Google Tensor G4",
    "gpu": "Mali-G715 MP7",
    "displayInches": 6.3,
    "resolution": "2424x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4700,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Google_Pixel_9",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "gpu"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. batteryMah is the typical value.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "asus-rog-phone-8",
    "manufacturer": "asus",
    "name": "ROG Phone 8",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Qualcomm Adreno 750",
    "displayInches": 6.78,
    "resolution": "2400x1080",
    "refreshHz": 165,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5500,
    "osAtLaunch": "Android 14 with ROG UI",
    "sources": [
      {
        "url": "https://rog.asus.com/phones/rog-phone-8/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.asus.com/us/news/u7umgllofhc4btsc/",
        "type": "official",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-31",
        "variant": "US"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. 165 Hz is a special-mode maximum.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "asus-rog-phone-9",
    "manufacturer": "asus",
    "name": "ROG Phone 9",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite",
    "gpu": "Qualcomm Adreno 830",
    "displayInches": 6.78,
    "resolution": "2400x1080",
    "refreshHz": 185,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5800,
    "osAtLaunch": "Android 15",
    "sources": [
      {
        "url": "https://rog.asus.com/phones/rog-phone-9/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://press.asus.com/news/press-releases/asus-rog-phone-9-series-features-anime-vision-display-and-ai-gaming/",
        "type": "official",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. 185 Hz is a special-mode maximum.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a15-5g",
    "manufacturer": "samsung",
    "name": "Galaxy A15 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Dimensity 6100+",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.5,
    "resolution": "2340x1080",
    "refreshHz": 90,
    "ramGb": null,
    "batteryMah": 5000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://image-us.samsung.com/SamsungUS/samsungbusiness/mobile/phones/galaxy-a/HHP449741_A15_5G_Spec_Sheet.pdf",
        "type": "official",
        "fields": [
          "displayInches",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_A15",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a15-5g-blue-black-128gb-sm-a156ezknins/",
        "type": "official",
        "fields": [
          "resolution",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "India, SM-A156E"
      },
      {
        "url": "https://news.samsung.com/in/samsung-galaxy-a25-5g-galaxy-a15-5g-with-awesome-camera-and-new-editing-features-launched-in-india",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz"
        ],
        "accessed": "2026-12-31",
        "variant": "India"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. releaseYear is the announcement year (11 Dec 2023). US official sheet lists 4GB only and does not name the chipset. RAM options may mix regional variants.",
    "variant": null,
    "conflicts": [
      {
        "field": "ramGb",
        "values": [
          "4 (US official sheet)",
          "4/6/8 (secondary)"
        ],
        "resolution": "Unknown: list mixes markets."
      }
    ]
  },
  {
    "id": "samsung-galaxy-a25-5g",
    "manufacturer": "samsung",
    "name": "Galaxy A25 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Exynos 1280",
    "gpu": "Mali-G68",
    "displayInches": 6.5,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://image-us.samsung.com/SamsungUS/samsungbusiness/mobile/phones/galaxy-a/HHP449741_A25_5G_SpecSheet.pdf",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.phonearena.com/phones/Samsung-Galaxy-A25-5G_id12266",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "releaseYear is the announcement year (11 Dec 2023). ramGb may be incomplete: the two fetched pages show only the 6GB configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a35-5g",
    "manufacturer": "samsung",
    "name": "Galaxy A35 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Exynos 1380",
    "gpu": "Mali-G68 MP5",
    "displayInches": 6.6,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, One UI 6.1",
    "sources": [
      {
        "url": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-navy-128gb-sm-a356ezkjins/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_A35_5G",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "gpu",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Official India page is for one 8GB variant.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a55-5g",
    "manufacturer": "samsung",
    "name": "Galaxy A55 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Exynos 1480",
    "gpu": "Xclipse 530",
    "displayInches": 6.6,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.samsung.com/nz/smartphones/galaxy-a/galaxy-a55-5g-awesome-navy-256gb-sm-a556ezkcxnz/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.phonearena.com/phones/Samsung-Galaxy-A55-5G_id12259",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://phonearena.com/news/samsung-exynos-1480-finally-detailed-what-is-under-the-hood-of-the-galaxy-a55_id156762",
        "type": "secondary",
        "fields": [
          "processor",
          "gpu"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Resolution follows the official page (2340x1080); PhoneArena lists 2400x1080. GPU comes from an article saying the Exynos 1480 has Xclipse 530 and is used in the A55. Official page shows one 8GB variant.",
    "variant": null,
    "conflicts": [
      {
        "field": "resolution",
        "values": [
          "2340x1080 (Samsung)",
          "2400x1080 (PhoneArena)"
        ],
        "resolution": "Manufacturer figure used."
      }
    ]
  },
  {
    "id": "samsung-galaxy-m34-5g",
    "manufacturer": "samsung",
    "name": "Galaxy M34 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Samsung Exynos 1280",
    "gpu": "Mali-G68 MP4",
    "displayInches": 6.5,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 13, One UI 5.1",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_M34_5G",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.samsung.com/hk_en/smartphones/galaxy-m/galaxy-m34-5g-blue-128gb-sm-m346bzbptgy/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://news.samsung.com/in/samsung-launches-galaxy-m34-5g-in-india-with-monster-display-camera-and-battery-at-just-inr-16999",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "India"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Secondary source only.",
    "variant": null,
    "conflicts": [
      {
        "field": "displayInches",
        "values": [
          "Wikipedia contradicts itself",
          "6.5 (Samsung)"
        ],
        "resolution": "Manufacturer figure used."
      }
    ]
  },
  {
    "id": "samsung-galaxy-s23",
    "manufacturer": "samsung",
    "name": "Galaxy S23",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2 for Galaxy",
    "gpu": "Adreno 740",
    "displayInches": 6.1,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 3900,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Galaxy_S23",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_S23",
        "type": "secondary",
        "fields": [
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://news.samsung.com/global/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://image-us.samsung.com/SamsungUS/samsungbusiness/pdf/spec-sheets/s23/uscellular/hhp-s23-spec-uscc.pdf",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2026-12-31",
        "variant": "US (UScellular)"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Secondary sources only.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s24-ultra",
    "manufacturer": "samsung",
    "name": "Galaxy S24 Ultra",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3 for Galaxy",
    "gpu": "Adreno 750",
    "displayInches": 6.8,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, One UI 6.1",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_S24_Ultra",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://news.samsung.com/au/enter-the-new-era-of-mobile-ai-with-samsung-galaxy-s24-series",
        "type": "official",
        "fields": [
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31",
        "variant": "Australia"
      },
      {
        "url": "https://www.samsung.com/ae/support/mobile-devices/what-are-the-sizes-and-the-resolution-of-the-new-s24-series/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-31",
        "variant": "UAE"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Secondary source only.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-z-flip6",
    "manufacturer": "samsung",
    "name": "Galaxy Z Flip6",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3 for Galaxy",
    "gpu": "Adreno 750",
    "displayInches": 6.7,
    "resolution": "2640x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 14, One UI 6.1.1",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_Z_Flip_6",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://news.samsung.com/au/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Australia"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Main inner screen. Cover screen: 3.4 in, 748x720, 60Hz. Secondary source only.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-z-fold6",
    "manufacturer": "samsung",
    "name": "Galaxy Z Fold6",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3 for Galaxy",
    "gpu": "Adreno 750",
    "displayInches": 7.6,
    "resolution": "2160x1856",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4400,
    "osAtLaunch": "Android 14, One UI 6.1.1",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Samsung_Galaxy_Z_Fold_6",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://news.samsung.com/au/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Australia"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Main inner screen. Cover screen: 6.3 in, 2376x968. Secondary source only.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-moto-g54-5g",
    "manufacturer": "motorola",
    "name": "Moto G54 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Dimensity 7020",
    "gpu": "IMG BXM-8-256",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      4,
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Moto_G54_5G",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://motorolanews.com/the-trend-of-pantone-colors-vegan-leather-finish-arrive-to-new-moto-g-generation/",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026 pending an appropriately reusable source.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-moto-g84-5g",
    "manufacturer": "motorola",
    "name": "Moto G84 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695 5G",
    "gpu": null,
    "displayInches": 6.5,
    "resolution": null,
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": 5000,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.motorola.com/we/en/p/phones/moto-g/84-5g/pmipmgf35mx",
        "type": "official",
        "fields": [
          "processor",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.motorola.com/gb/en/p/phones/moto-g/84-5g/pmipmgf35mx",
        "type": "official",
        "fields": [
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "UK"
      },
      {
        "url": "https://motorolanews.com/the-trend-of-pantone-colors-vegan-leather-finish-arrive-to-new-moto-g-generation/",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Secondary source only.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-edge-50-pro",
    "manufacturer": "motorola",
    "name": "Edge 50 Pro",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7 Gen 3",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2712x1220",
    "refreshHz": 144,
    "ramGb": null,
    "batteryMah": 4500,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Motorola_Edge_50_series",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Motorola_Edge_50_series",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "GSMArena-derived values were removed on 30 December 2026; gaps were refilled from the sources listed where possible. Secondary source only; Motorola support page could not be fetched (robots disallowed). Category is a judgement call (upper midrange). RAM options are an interpretation of \"up to 12GB\" plus a regional 8 GB model.",
    "variant": null,
    "conflicts": [
      {
        "field": "ramGb",
        "values": [
          "up to 12",
          "8 (India model)"
        ],
        "resolution": "Unknown: no single list is stated."
      }
    ]
  },
  {
    "id": "xiaomi-13t",
    "manufacturer": "xiaomi",
    "name": "Xiaomi 13T",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "MediaTek Dimensity 8200-Ultra",
    "gpu": "Mali-G610",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "MIUI 14 (Android 13)",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/xiaomi-13t-leica/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.notebookcheck.net/Xiaomi-13T-launches-with-competitive-pricing-and-four-years-of-Android-OS-updates.755641.0.html",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "RAM per global page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "xiaomi-14t",
    "manufacturer": "xiaomi",
    "name": "Xiaomi 14T",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "MediaTek Dimensity 8300-Ultra",
    "gpu": "Arm Mali-G615 MC6",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 144,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Xiaomi HyperOS",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/xiaomi-14t/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.notebookcheck.net/Xiaomi-14T-and-14T-Pro-debut-globally-with-4-000-nit-144-Hz-displays-powerhouse-chipsets-and-impressive-cameras.894211.0.html",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global page lists 12GB only; other regions may differ.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "xiaomi-15",
    "manufacturer": "xiaomi",
    "name": "Xiaomi 15",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Snapdragon 8 Elite",
    "gpu": "Adreno",
    "displayInches": 6.36,
    "resolution": "2670x1200",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5240,
    "osAtLaunch": "Xiaomi HyperOS 2",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/xiaomi-15/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.wikiwand.com/en/articles/Xiaomi_15",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global variant; China variant may differ in battery and RAM. Announced Oct 2024; global launch March 2025.",
    "variant": "Global",
    "conflicts": []
  },
  {
    "id": "redmi-13c",
    "manufacturer": "redmi",
    "name": "Redmi 13C",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G85",
    "gpu": "Arm Mali-G52 MC2",
    "displayInches": 6.74,
    "resolution": "1600x720",
    "refreshHz": 90,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "MIUI 14 (Android 13)",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-13c/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Redmi_13C",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G model; the 13C 5G is a different device.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "redmi-note-13-pro-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 13 Pro 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Snapdragon 7s Gen 2",
    "gpu": "Adreno",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5100,
    "osAtLaunch": "MIUI 14",
    "sources": [
      {
        "url": "https://www.mi.com/global/redmi-note-13-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Redmi_Note_13",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global variant; other regional variants may differ. releaseYear is the China launch (Sept 2023); global date not confirmed on fetched pages.",
    "variant": "Global 5G",
    "conflicts": []
  },
  {
    "id": "redmi-note-14-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 14 5G",
    "releaseYear": 2025,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7025-Ultra",
    "gpu": "IMG BXM-8-256",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8,
      12
    ],
    "batteryMah": 5110,
    "osAtLaunch": "Xiaomi HyperOS",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-14-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.notebookcheck.net/Xiaomi-releases-Redmi-Note-14-5G-globally-with-same-108-MP-camera-as-older-Redmi-Note-13-5G.945062.0.html",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global 5G variant; China/India variants may differ. releaseYear is the global launch (Jan 2025); the China model (2024) is a different variant, and the global design reached India in Dec 2024.",
    "variant": "Global 5G",
    "conflicts": []
  },
  {
    "id": "poco-x6-pro",
    "manufacturer": "poco",
    "name": "POCO X6 Pro",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8300-Ultra",
    "gpu": "Mali-G615",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Xiaomi HyperOS",
    "sources": [
      {
        "url": "https://www.po.co/global/product/poco-x6-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.androidauthority.com/p-3401284",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-f6",
    "manufacturer": "poco",
    "name": "POCO F6",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Snapdragon 8s Gen 3",
    "gpu": "Adreno",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Xiaomi HyperOS",
    "sources": [
      {
        "url": "https://www.po.co/global/product/poco-f6/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://9to5google.com/2024/05/23/poco-f6-launch/",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-m6-pro",
    "manufacturer": "poco",
    "name": "POCO M6 Pro",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "MediaTek Helio G99-Ultra",
    "gpu": "Arm Mali-G57 MC2",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "MIUI 14 for POCO",
    "sources": [
      {
        "url": "https://www.po.co/global/product/poco-m6-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://handwiki.org/wiki/Engineering:Poco_M6_Pro",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G model; a different 5G phone shares the name in some markets.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "oneplus-12",
    "manufacturer": "oneplus",
    "name": "OnePlus 12",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Snapdragon 8 Gen 3",
    "gpu": "Adreno 750",
    "displayInches": 6.82,
    "resolution": "3168x1440",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5400,
    "osAtLaunch": "OxygenOS 14.0 (Android 14)",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/12/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.wikiwand.com/en/articles/OnePlus_12",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global page. Announced in China Dec 2023; global launch was later (not verified on a fetched page).",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oneplus-nord-4",
    "manufacturer": "oneplus",
    "name": "OnePlus Nord 4",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Snapdragon 7+ Gen 3",
    "gpu": "Adreno 732",
    "displayInches": 6.74,
    "resolution": "2772x1240",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5500,
    "osAtLaunch": "OxygenOS 14.1 (Android 14)",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/nord-4/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://9to5google.com/2024/07/16/oneplus-nord-4/",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global page lists 12/16GB; some markets may also sell other RAM options.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oneplus-13",
    "manufacturer": "oneplus",
    "name": "OnePlus 13",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Snapdragon 8 Elite",
    "gpu": "Adreno 830",
    "displayInches": 6.82,
    "resolution": "3168x1440",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 6000,
    "osAtLaunch": "OxygenOS 15.0 (Android 15)",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/13/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.wikiwand.com/en/articles/OnePlus_13",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Global version; China version ships ColorOS. Announced Oct 2024 in China; international launch Jan 2025.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-reno12-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno12 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7300-Energy",
    "gpu": "Arm Mali-G615",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "ColorOS 14.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno12/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.oppo.com/in/newsroom/press/oppo-india-launches-reno12-5g-series/",
        "type": "official",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "RAM options are those on the global (en) page; other markets may differ. Battery is typical value.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-a60",
    "manufacturer": "oppo",
    "name": "OPPO A60",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.67,
    "resolution": "1604x720",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "ColorOS 14.0.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a60/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://phonesdata.com/en/smartphones/oppo/a60-5464522/",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "RAM options are those on the global (en) page. Battery is typical value. Release year rests on a minor spec aggregator.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-c67",
    "manufacturer": "realme",
    "name": "realme C67",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Snapdragon 685",
    "gpu": "Adreno 610",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, realme UI",
    "sources": [
      {
        "url": "https://www.realme.com/my/realme-c67/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.technobaboy.com/2023/12/19/realme-c67-4g-specs-price/",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G model (Malaysia page, LTE bands only). A separate C67 5G exists with different hardware and is not covered here. RAM options are Malaysia's. Year is from dated launch coverage (19 Dec 2023, Indonesia).",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "realme-12-pro-plus-5g",
    "manufacturer": "realme",
    "name": "realme 12 Pro+ 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Snapdragon 7s Gen 2",
    "gpu": "Adreno 710",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, realme UI 5.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-ar/realme-12-pro-plus/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/List_of_Realme_products",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Middle East page; RAM options may differ by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-gt-6",
    "manufacturer": "realme",
    "name": "realme GT 6",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Snapdragon 8s Gen 3",
    "gpu": "Adreno 735",
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5500,
    "osAtLaunch": "Android 14, realme UI 5.0",
    "sources": [
      {
        "url": "https://www.realme.com/my/realme-gt-6/specs",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Realme_GT_Series",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "gpu"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Malaysia page; other regions may offer an 8 GB variant (not verified from a usable source). GPU model not named on the page. Wikipedia lists 8/12/16 GB RAM across variants.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "vivo-v40",
    "manufacturer": "vivo",
    "name": "vivo V40",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7 Gen 3",
    "gpu": "Adreno 720",
    "displayInches": 6.78,
    "resolution": "2800x1260",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5500,
    "osAtLaunch": "Android 14, Funtouch OS 14",
    "sources": [
      {
        "url": "https://vivo.com/eu/products/param/v40-5g",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Vivo_V40",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "gpu"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "Official figures are from the EU V40 5G page; RAM options may differ by region.",
    "variant": "EU 5G",
    "conflicts": []
  },
  {
    "id": "huawei-pura-70",
    "manufacturer": "huawei",
    "name": "HUAWEI Pura 70",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Kirin 9000S1",
    "gpu": null,
    "displayInches": 6.6,
    "resolution": "2760x1256",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4900,
    "osAtLaunch": "HarmonyOS 4.2 (China); EMUI 14.2 (global)",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Huawei_Pura_70",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://gizchina.com/2024/04/18/huawei-pura-70-pura-70-pro-pro-launched/amp",
        "type": "secondary",
        "fields": [
          "processor",
          "refreshHz"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.notebookcheck.net/Huawei-Pura-70.857728.0.html",
        "type": "secondary",
        "fields": [
          "resolution",
          "ramGb"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://consumer.huawei.com/sa-en/phones/pura70/specs/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2026-12-31",
        "variant": "Saudi Arabia"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Huawei_Pura_70",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Processor confirmed on Huawei's Saudi Arabia page. RAM is the configuration listed there.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "huawei-nova-12i",
    "manufacturer": "huawei",
    "name": "HUAWEI nova 12i",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.7,
    "resolution": "2388x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.huaweicentral.com/huawei-nova-12i-12s-and-12-se-launched-check-price-and-availability/",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.huaweicentral.com/huawei-nova-12i-equips-emui-14-108mp-main-camera-5000mah-battery-and-more/",
        "type": "secondary",
        "fields": [],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G phone. Notebookcheck's spec table says HarmonyOS instead of EMUI.",
    "variant": null,
    "conflicts": [
      {
        "field": "osAtLaunch",
        "values": [
          "EMUI 14",
          "HarmonyOS (Notebookcheck table)"
        ],
        "resolution": "Unknown: sources disagree."
      }
    ]
  },
  {
    "id": "honor-x9b",
    "manufacturer": "honor",
    "name": "HONOR X9b",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Snapdragon 6 Gen 1",
    "gpu": "Adreno 710",
    "displayInches": 6.78,
    "resolution": "2652x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5800,
    "osAtLaunch": "Android 13, MagicOS 7.2",
    "sources": [
      {
        "url": "https://www.honor.com/ph/phones/honor-x9b/spec/",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://en.wikipedia.org/wiki/Honor_X9b",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.honor.com/mea/phones/honor-x9b/spec/",
        "type": "official",
        "fields": [
          "processor"
        ],
        "accessed": "2026-12-31",
        "variant": "Middle East and Africa"
      },
      {
        "url": "https://www.honor.com/global/phones/honor-x9b/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Global"
      }
    ],
    "notes": "5G model. Wikipedia's infobox says 2652x1200 while its body says 1220x2652; 1220 recorded. Official values are from page metadata.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "honor-200",
    "manufacturer": "honor",
    "name": "HONOR 200",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Snapdragon 7 Gen 3",
    "gpu": "Adreno 720",
    "displayInches": 6.7,
    "resolution": "2664x1200",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": 5200,
    "osAtLaunch": "Android 14, MagicOS 8.0",
    "sources": [
      {
        "url": "https://www.mobilkanal.com/en/reviews/honor-200-review-specs-display-camera-and-battery",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.honor.com/ph/phones/honor-200/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Philippines"
      },
      {
        "url": "https://www.o2.co.uk/help/phones-sims-and-devices/honor/200-5g-android-14/specifications",
        "type": "secondary",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "UK (O2 carrier)"
      }
    ],
    "notes": "HONOR Philippines page confirms processor, screen, refresh rate, battery and MagicOS. GPU and Android version rest on a UK carrier page; release year on a minor secondary site.",
    "variant": null,
    "conflicts": [
      {
        "field": "ramGb",
        "values": [
          "8/12/16 (mobilkanal)",
          "8/12 (O2 UK)"
        ],
        "resolution": "Unknown: lists differ, probably by market."
      }
    ]
  },
  {
    "id": "infinix-note-40-pro",
    "manufacturer": "infinix",
    "name": "Infinix Note 40 Pro 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7020",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": "2436x1080",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": 5000,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.infinixmobility.com/NOTE-40-Pro-5G",
        "type": "official",
        "fields": [
          "processor",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://nextrift.com/202433620/",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://wap.my.infinixmobility.com/NOTE-40-Pro-5G",
        "type": "official",
        "fields": [
          "processor",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Malaysia"
      }
    ],
    "notes": "5G variant. The 4G Note 40 Pro differs (Helio G99 Ultimate, 70W). Base RAM not stated on pages used.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "infinix-gt-20-pro",
    "manufacturer": "infinix",
    "name": "Infinix GT 20 Pro",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8200 Ultimate",
    "gpu": "Mali-G610 MC6",
    "displayInches": 6.78,
    "resolution": null,
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, XOS 14",
    "sources": [
      {
        "url": "https://en.wikipedia.org/wiki/Infinix_GT_20_Pro",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "gpu",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.infinixmobility.com/GT-20-Pro",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2026-12-31",
        "variant": "Global"
      }
    ],
    "notes": "A review (noypigeeks) gives 2400x1080.",
    "variant": null,
    "conflicts": [
      {
        "field": "resolution",
        "values": [
          "2436x1080",
          "2400x1080 (one review)"
        ],
        "resolution": "Unknown: sources disagree; maker states only FHD+."
      }
    ]
  },
  {
    "id": "tecno-spark-20-pro",
    "manufacturer": "tecno",
    "name": "TECNO Spark 20 Pro",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G99",
    "gpu": "Mali-G57 MP2",
    "displayInches": 6.78,
    "resolution": "2436x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, HiOS 13",
    "sources": [
      {
        "url": "https://www.lowyat.net/2023/312945/tecno-annouces-the-spark-20-pro/",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://www.notebookcheck.net/Tecno-Spark-20-Pro-smartphone-review-Surprisingly-good-cameras-for-under-EUR200.805680.0.html",
        "type": "secondary",
        "fields": [
          "resolution",
          "gpu"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G model (a 5G version is separate). Launch OS uncertain: Notebookcheck's review unit is listed with Android 14.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "tecno-camon-30",
    "manufacturer": "tecno",
    "name": "TECNO Camon 30 4G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Helio G99 Ultimate",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.78,
    "resolution": "2436x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, HiOS 14",
    "sources": [
      {
        "url": "https://www.tecno.com/ke/phones/product-detail/product/camon-30/",
        "type": "official",
        "fields": [
          "batteryMah"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://root-nation.com/en/gadgets-en/smartphones-en/en-tecno-camon-30-review/?amp=",
        "type": "secondary",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2026-12-30"
      },
      {
        "url": "https://themobileindian.com/news/tecno-camon-30-series-unveiled-at-mwc-2024-details-about-all-4-models",
        "type": "secondary",
        "fields": [
          "releaseYear"
        ],
        "accessed": "2026-12-30"
      }
    ],
    "notes": "4G variant; Camon 30 5G uses Dimensity 7020. RAM is the reviewed unit only; other options may exist.",
    "variant": "4G",
    "conflicts": []
  },

  {
    "id": "sony-xperia-1-vi",
    "manufacturer": "sony",
    "name": "Sony Xperia 1 VI",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": null,
    "gpu": null,
    "displayInches": 6.5,
    "resolution": "1080x2340",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/xperia-1-vi-512gb/specifications",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.sony.com/electronics/support/mobile-phones-tablets-mobile-phones/xperia-1-v-256gb/articles/SX243901",
        "type": "official",
        "fields": [
          "releaseYear",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Processor, GPU and battery capacity are left unknown in this record because the cited official pages used here do not establish them.",
    "variant": "512GB",
    "conflicts": []
  },
  {
    "id": "sony-xperia-10-vi",
    "manufacturer": "sony",
    "name": "Sony Xperia 10 VI",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": null,
    "gpu": null,
    "displayInches": 6.1,
    "resolution": "2520x1080",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/xperia-10-vi/specifications",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2026-12-31"
      },
      {
        "url": "https://www.sony.com/electronics/support/mobile-phones-tablets-mobile-phones/xperia-1-v-256gb/articles/SX243901",
        "type": "official",
        "fields": [
          "releaseYear",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Unconfirmed hardware fields remain null rather than inferred from third-party listings.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "nokia-xr21",
    "manufacturer": "nokia",
    "name": "Nokia XR21",
    "releaseYear": 2023,
    "category": "rugged",
    "processor": null,
    "gpu": null,
    "displayInches": 6.49,
    "resolution": "1080x2400",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.hmd.com/en_int/nokia-xr-21/specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Only display specifications shown on the cited HMD page have been populated; other fields remain unknown.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "nokia-g60-5g",
    "manufacturer": "nokia",
    "name": "Nokia G60 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": null,
    "gpu": null,
    "displayInches": 6.58,
    "resolution": "1080x2400",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.hmd.com/en_int/nokia-g-60/specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Only display specifications shown on the cited HMD page have been populated; other fields remain unknown.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "nothing-phone-1",
    "manufacturer": "nothing",
    "name": "Nothing Phone (1)",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": null,
    "gpu": null,
    "displayInches": 6.55,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": null,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://checkout.nothing.tech/pages/phone-1",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Official product page confirms display and RAM configurations. Processor, battery and launch OS are not populated in this source-backed batch.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "meizu-21",
    "manufacturer": "meizu",
    "name": "Meizu 21",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno 750",
    "displayInches": 6.55,
    "resolution": "2340x1080",
    "refreshHz": null,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4800,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.meizu.com/global/product/meizu-21/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "RAM entries reflect listed configurations. Refresh rate and launch OS were not filled because they were not confirmed by the cited page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "meizu-21-note",
    "manufacturer": "meizu",
    "name": "Meizu 21 Note",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 144,
    "ramGb": [
      16
    ],
    "batteryMah": 5500,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.meizu.com/global/product/meizu-21-note/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "The manufacturer describes an adaptive 144Hz (1–120Hz) display and up to 2160Hz touch sampling in select games; touch sampling is not used as a sensitivity multiplier.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "meizu-note-21",
    "manufacturer": "meizu",
    "name": "Meizu Note 21",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "Unisoc T606",
    "gpu": null,
    "displayInches": null,
    "resolution": null,
    "refreshHz": null,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.meizu.com/global/product/meizu-note-21/specs",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2026-12-31"
      }
    ],
    "notes": "Official source lists processor, Android 14 and RAM configurations. Display, GPU and battery are left unknown.",
    "variant": null,
    "conflicts": []
  }

,

  {
    "id": "motorola-edge-50-fusion",
    "manufacturer": "motorola",
    "name": "Motorola Edge 50 Fusion",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7s Gen 2",
    "gpu": "Adreno 710",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://motorola-mobility-en-xp--tst1.custhelp.com/app/answers/detail/a_id/187366",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola support specification for the listed regional variant. RAM and refresh-rate availability can vary by market.",
    "variant": "Regional variants may differ",
    "conflicts": []
  },
  {
    "id": "motorola-edge-50-neo",
    "manufacturer": "motorola",
    "name": "Motorola Edge 50 Neo",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": null,
    "gpu": null,
    "displayInches": 6.4,
    "resolution": null,
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": 4310,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.motorola.com/gb/en/p/phones/motorola-edge/50-neo/pmipmgz38mq?pn=PB310028GB",
        "type": "official",
        "fields": [
          "displayInches",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Official Motorola product page confirms display size, refresh rate and battery capacity. Other hardware fields remain unknown in this source record.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-edge-60-fusion",
    "manufacturer": "motorola",
    "name": "Motorola Edge 60 Fusion",
    "releaseYear": 2025,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7400",
    "gpu": "Arm Mali-G615 MC2",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5500,
    "osAtLaunch": "Android 15",
    "sources": [
      {
        "url": "https://motorola-mobility-en-in--dev3.custhelp.com/app/answers/detail/a_id/187360/~/specifications---motorola-edge-60-fusion",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola support specifications for India variant; battery and RAM configurations may vary by region.",
    "variant": "India variant",
    "conflicts": []
  },
  {
    "id": "motorola-edge-60-pro",
    "manufacturer": "motorola",
    "name": "Motorola Edge 60 Pro",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "MediaTek Dimensity 8350",
    "gpu": "Arm Mali-G615 MC6",
    "displayInches": 6.7,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 15",
    "sources": [
      {
        "url": "https://motorola-mobility-en-in--tst3.custhelp.com/app/answers/detail/a_id/185971",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola support page for a regional configuration. Other markets can have different RAM and storage variants.",
    "variant": "12GB RAM regional configuration",
    "conflicts": []
  }
,

  {
    "id": "nubia-z60-ultra",
    "manufacturer": "nubia",
    "name": "nubia Z60 Ultra",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno 750",
    "displayInches": 6.8,
    "resolution": "2480x1116",
    "refreshHz": 120,
    "ramGb": [
      8,
      12,
      16
    ],
    "batteryMah": 6000,
    "osAtLaunch": "MyOS 14",
    "sources": [
      {
        "url": "https://intl.nubia.com/products/nubia-z60-ultra",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global nubia store specification. Configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmagic-10-pro",
    "manufacturer": "redmagic",
    "name": "REDMAGIC 10 Pro",
    "releaseYear": 2025,
    "category": "gaming",
    "processor": "Qualcomm Snapdragon 8 Elite",
    "gpu": null,
    "displayInches": 6.853,
    "resolution": "2688x1216",
    "refreshHz": 144,
    "ramGb": [
      12,
      16,
      24
    ],
    "batteryMah": 7050,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://global.redmagic.gg/pages/redmagic-10-pro-specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://na.redmagic.com/products/redmagic-10-pro",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Battery capacity and chipset taken from REDMAGIC regional product listing; RAM configurations vary by region.",
    "variant": "Global / North America variants",
    "conflicts": []
  },
  {
    "id": "tcl-50-pro-nxtpaper-5g",
    "manufacturer": "tcl",
    "name": "TCL 50 Pro NXTPAPER 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": null,
    "gpu": null,
    "displayInches": 6.8,
    "resolution": null,
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": null,
    "sources": [
      {
        "url": "https://www.tcl.com/global/en/mobile/tcl-50-pro-nxtpaper-5g",
        "type": "official",
        "fields": [
          "displayInches",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Only the display size and refresh rate are populated from the official product page in this batch; remaining hardware fields are unknown.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "htc-u24-pro",
    "manufacturer": "htc",
    "name": "HTC U24 Pro",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7 Gen 3",
    "gpu": null,
    "displayInches": 6.8,
    "resolution": "2436x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4600,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.htc.com/eu/smartphones/htc-u24-pro/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "HTC EU official specifications. Regional availability may vary.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "zte-axon-60-ultra",
    "manufacturer": "zte",
    "name": "ZTE Axon 60 Ultra",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": null,
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.ztedevices.com/cn/product/zte-axon-60-ultra/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Important availability note: announced as a government and enterprise product rather than a broadly sold consumer phone. Included for historical catalog completeness.",
    "variant": "China government / enterprise edition",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-s25",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S25",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite for Galaxy",
    "gpu": "Adreno 830",
    "displayInches": 6.2,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 15, One UI 7",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/ae/business/smartphones/galaxy-s/galaxy-s25-pinkgold-256gb-sm-s931bzdomea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Galaxy S25 series specification; battery is typical capacity.",
    "variant": "Base model",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s25-plus",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S25+",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite for Galaxy",
    "gpu": "Adreno 830",
    "displayInches": 6.7,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4900,
    "osAtLaunch": "Android 15, One UI 7",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Galaxy S25+ series specification; battery is typical capacity.",
    "variant": "Plus model",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s25-ultra",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S25 Ultra",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite for Galaxy",
    "gpu": "Adreno 830",
    "displayInches": 6.9,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 15, One UI 7",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Galaxy S25 Ultra specification; battery is typical capacity.",
    "variant": "Ultra model",
    "conflicts": []
  },
  {
    "id": "google-pixel-9-pro",
    "manufacturer": "google",
    "name": "Google Pixel 9 Pro",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Google Tensor G4",
    "gpu": null,
    "displayInches": 6.3,
    "resolution": "2856x1280",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": 4700,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-GB",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google lists typical battery capacity; GPU not populated because the cited official specifications do not name it.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "xiaomi-15-ultra",
    "manufacturer": "xiaomi",
    "name": "Xiaomi 15 Ultra",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite",
    "gpu": "Adreno GPU",
    "displayInches": 6.73,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 15, HyperOS 2",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/xiaomi-15-ultra/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global specifications. Battery omitted here because regional capacity differs; RAM shown for listed global configurations.",
    "variant": "Global",
    "conflicts": []
  },
  {
    "id": "oneplus-13r",
    "manufacturer": "oneplus",
    "name": "OnePlus 13R",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno 750",
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 15, OxygenOS 15",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/13r/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 12GB+256GB configuration.",
    "variant": "Global",
    "conflicts": []
  },
  {
    "id": "oneplus-12r",
    "manufacturer": "oneplus",
    "name": "OnePlus 12R",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 120,
    "ramGb": [
      8,
      16
    ],
    "batteryMah": 5500,
    "osAtLaunch": "Android 14, OxygenOS 14",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/12r/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "RAM configurations vary by regional SKU.",
    "variant": "Global",
    "conflicts": []
  },
  {
    "id": "realme-gt-7-pro",
    "manufacturer": "realme",
    "name": "realme GT 7 Pro",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite",
    "gpu": "Adreno 830",
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 6500,
    "osAtLaunch": "Android 15, realme UI 6.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-gt-7-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Middle East and Africa specification page; regional battery capacity may vary.",
    "variant": "MEA",
    "conflicts": []
  },
  {
    "id": "honor-magic7-pro",
    "manufacturer": "honor",
    "name": "HONOR Magic7 Pro",
    "releaseYear": 2025,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Elite",
    "gpu": "Adreno 830",
    "displayInches": 6.8,
    "resolution": "2800x1280",
    "refreshHz": null,
    "ramGb": [
      12
    ],
    "batteryMah": 5270,
    "osAtLaunch": "Android 15, MagicOS 9.0",
    "sources": [
      {
        "url": "https://www.honor.com/mea/phones/honor-magic7-pro/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.honor.com/ae-en/shop/buying-guide/introducing-honor-magic7-pro/",
        "type": "official",
        "fields": [
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA/global battery capacity and 12GB configuration. Refresh rate left unknown in this record because the cited official spec page excerpt does not confirm it.",
    "variant": "MEA",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-a56-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A56 5G",
    "releaseYear": 2025,
    "category": "midrange",
    "processor": "Samsung Exynos 1580",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 15, One UI 7",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a56-5g-awesome-graphite-128gb-sm-a566bzkvmda/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/uk/support/mobile-devices/what-are-the-features-of-the-galaxy-a56-5g-a36-5g-and-a26-5g/",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "RAM options vary by market; regional listings may differ.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a36-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A36 5G",
    "releaseYear": 2025,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 6 Gen 3",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 15, One UI 7",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a36-5g-awesome-black-128gb-sm-a366bzkpmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/uk/support/mobile-devices/what-are-the-features-of-the-galaxy-a56-5g-a36-5g-and-a26-5g/",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "RAM options vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oppo-find-x8",
    "manufacturer": "oppo",
    "name": "OPPO Find X8",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "MediaTek Dimensity 9400",
    "gpu": null,
    "displayInches": 6.59,
    "resolution": "2760x1256",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 15, ColorOS 15",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-find-x/find-x8/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2651 model. Battery left unknown in this entry.",
    "variant": "CPH2651",
    "conflicts": []
  },
  {
    "id": "oppo-find-x8-pro",
    "manufacturer": "oppo",
    "name": "OPPO Find X8 Pro",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "MediaTek Dimensity 9400",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": "2780x1264",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 15, ColorOS 15",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-find-x/find-x8-pro/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2659 model. Battery capacity not populated from the cited page.",
    "variant": "CPH2659",
    "conflicts": []
  },
  {
    "id": "vivo-x200",
    "manufacturer": "vivo",
    "name": "vivo X200",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "MediaTek Dimensity 9400",
    "gpu": null,
    "displayInches": 6.67,
    "resolution": "2800x1260",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5800,
    "osAtLaunch": "Android 15, Funtouch OS 15",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/x200",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Overseas version; configurations vary by market.",
    "variant": "Global / overseas",
    "conflicts": []
  },
  {
    "id": "vivo-x200-pro",
    "manufacturer": "vivo",
    "name": "vivo X200 Pro",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "MediaTek Dimensity 9400",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": "2800x1260",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 15, Funtouch OS 15",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/x200-pro",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Overseas version excluding specified regional exceptions.",
    "variant": "Global / overseas",
    "conflicts": []
  },
  {
    "id": "honor-magic-v3",
    "manufacturer": "honor",
    "name": "HONOR Magic V3",
    "releaseYear": 2024,
    "category": "foldable",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno 750",
    "displayInches": 7.92,
    "resolution": "2344x2156",
    "refreshHz": null,
    "ramGb": [
      12
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 14, MagicOS 8.0.1",
    "sources": [
      {
        "url": "https://www.honor.com/mea/phones/honor-magic-v3/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.honor.com/global/phones/honor-magic-v3/spec/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Foldable: display fields refer to the inner display; outer display is 6.43 inches at 2376x1060. Refresh rate and battery are left unknown.",
    "variant": "Global / MEA",
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-12-pro",
    "manufacturer": "apple",
    "name": "Apple iPhone 12 Pro",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Apple A14 Bionic",
    "gpu": "Apple 4-core GPU",
    "displayInches": 6.1,
    "resolution": "2532x1170",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 14",
    "sources": [
      {
        "url": "https://support.apple.com/en-gb/111875",
        "type": "official",
        "fields": [
          "releaseYear",
          "processor",
          "displayInches",
          "resolution"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in its technical specification page; left unknown.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "apple-iphone-12-pro-max",
    "manufacturer": "apple",
    "name": "Apple iPhone 12 Pro Max",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Apple A14 Bionic",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2778x1284",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 14",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111874",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM, GPU core count or battery capacity on this page.",
    "variant": "Pro Max",
    "conflicts": []
  },
  {
    "id": "apple-iphone-13-pro",
    "manufacturer": "apple",
    "name": "Apple iPhone 13 Pro",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.1,
    "resolution": "2532x1170",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 15",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111871",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery are not published by Apple.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "apple-iphone-13-pro-max",
    "manufacturer": "apple",
    "name": "Apple iPhone 13 Pro Max",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.7,
    "resolution": "2778x1284",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 15",
    "sources": [
      {
        "url": "https://support.apple.com/ar-om/111870",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery are not published by Apple.",
    "variant": "Pro Max",
    "conflicts": []
  },
  {
    "id": "apple-iphone-14-plus",
    "manufacturer": "apple",
    "name": "Apple iPhone 14 Plus",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.7,
    "resolution": "2778x1284",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 16",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111854",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not list RAM or battery capacity in this specification page.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "apple-iphone-14-pro",
    "manufacturer": "apple",
    "name": "Apple iPhone 14 Pro",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Apple A16 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.1,
    "resolution": "2556x1179",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 16",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111849",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery capacity are not published by Apple.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "apple-iphone-14-pro-max",
    "manufacturer": "apple",
    "name": "Apple iPhone 14 Pro Max",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Apple A16 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.7,
    "resolution": "2796x1290",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 16",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111846",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery capacity are not published by Apple.",
    "variant": "Pro Max",
    "conflicts": []
  },
  {
    "id": "apple-iphone-15-plus",
    "manufacturer": "apple",
    "name": "Apple iPhone 15 Plus",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Apple A16 Bionic",
    "gpu": "Apple 5-core GPU",
    "displayInches": 6.7,
    "resolution": "2796x1290",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 17",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111830",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not list RAM or battery capacity in its technical specification page.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "apple-iphone-15-pro",
    "manufacturer": "apple",
    "name": "Apple iPhone 15 Pro",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Apple A17 Pro",
    "gpu": "Apple 6-core GPU",
    "displayInches": 6.1,
    "resolution": "2556x1179",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 17",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111829",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery capacity are not published by Apple.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "apple-iphone-15-pro-max",
    "manufacturer": "apple",
    "name": "Apple iPhone 15 Pro Max",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Apple A17 Pro",
    "gpu": "Apple 6-core GPU",
    "displayInches": 6.7,
    "resolution": "2796x1290",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 17",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111828",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ProMotion supports adaptive refresh rates up to 120Hz. RAM and battery capacity are not published by Apple.",
    "variant": "Pro Max",
    "conflicts": []
  }
,

  {
    "id": "google-pixel-9-pro-xl",
    "manufacturer": "google",
    "name": "Google Pixel 9 Pro XL",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Google Tensor G4",
    "gpu": null,
    "displayInches": 6.8,
    "resolution": "2992x1344",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": 5060,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-AS",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity. GPU model not named in the cited specifications.",
    "variant": "Pro XL",
    "conflicts": []
  },
  {
    "id": "google-pixel-8",
    "manufacturer": "google",
    "name": "Google Pixel 8",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Google Tensor G3",
    "gpu": null,
    "displayInches": 6.2,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4575,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-GB",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU not specified in cited hardware page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-8-pro",
    "manufacturer": "google",
    "name": "Google Pixel 8 Pro",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Google Tensor G3",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2992x1344",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5050,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-GB",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU not specified in cited hardware page.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "google-pixel-7",
    "manufacturer": "google",
    "name": "Google Pixel 7",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Google Tensor G2",
    "gpu": null,
    "displayInches": 6.3,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4355,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU not specified in cited hardware page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-7-pro",
    "manufacturer": "google",
    "name": "Google Pixel 7 Pro",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Google Tensor G2",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-gb",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU not specified in cited hardware page.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s24-plus",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S24+",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Samsung Exynos 2400",
    "gpu": "Samsung Xclipse 940",
    "displayInches": 6.7,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4900,
    "osAtLaunch": "Android 14, One UI 6.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-s/galaxy-s24-plus-onyx-black-256gb-sm-s926bzkbmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf SM-S926B configuration. Chipset can vary by market; this entry represents the Exynos regional variant.",
    "variant": "Gulf Exynos variant",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s23-ultra",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S23 Ultra",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2 for Galaxy",
    "gpu": "Adreno 740",
    "displayInches": 6.8,
    "resolution": "3088x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, One UI 5.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/business/smartphones/galaxy-s/galaxy-s23-ultra-green-256gb-sm-s918bzgcmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf 12GB+256GB configuration; battery is typical capacity.",
    "variant": "Gulf",
    "conflicts": []
  }
,

  {
    "id": "xiaomi-14-ultra",
    "manufacturer": "xiaomi",
    "name": "Xiaomi 14 Ultra",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno GPU",
    "displayInches": 6.73,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      16
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, HyperOS",
    "sources": [
      {
        "url": "https://www.mi.com/om/product/xiaomi-14-ultra/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman product specification page; 16GB+512GB configuration. Battery typical capacity.",
    "variant": "Oman",
    "conflicts": []
  },
  {
    "id": "redmi-note-13-pro-plus-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 13 Pro+ 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7200-Ultra",
    "gpu": "Mali-G610",
    "displayInches": 6.67,
    "resolution": "2712x1220",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, MIUI 14",
    "sources": [
      {
        "url": "https://www.mi.com/ae-en/product/redmi-note-13-pro-plus-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "UAE global-market configuration; RAM and storage combinations vary by region.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "poco-f5",
    "manufacturer": "poco",
    "name": "POCO F5",
    "releaseYear": 2023,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 7+ Gen 2",
    "gpu": "Adreno GPU",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, MIUI 14 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/poco-f5/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global POCO F5 specification; configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-f5-pro",
    "manufacturer": "poco",
    "name": "POCO F5 Pro",
    "releaseYear": 2023,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 8+ Gen 1",
    "gpu": "Adreno GPU",
    "displayInches": 6.67,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5160,
    "osAtLaunch": "Android 13, MIUI 14 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/poco-f5-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global POCO F5 Pro specification; listed RAM/storage configurations.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-s24-fe",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S24 FE",
    "releaseYear": 2024,
    "category": "flagship",
    "processor": "Samsung Exynos 2400e",
    "gpu": "Samsung Xclipse 940",
    "displayInches": 6.7,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 14, One UI 6.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-s/galaxy-s24-fe-marble-gray-256gb-sm-s721bzacmea/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf Exynos 2400e variant. Battery capacity left unknown in this record.",
    "variant": "Gulf",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s23-fe",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S23 FE",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Samsung Exynos 2200",
    "gpu": "Samsung Xclipse 920",
    "displayInches": 6.4,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 13, One UI 5.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ie/support/mobile-devices/specifications-for-the-new-galaxy-s23-fe/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Samsung regional support page; specifications may vary by market.",
    "variant": "Exynos",
    "conflicts": []
  },
  {
    "id": "sony-xperia-1-v",
    "manufacturer": "sony",
    "name": "Sony Xperia 1 V",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.5,
    "resolution": "3840x1644",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.sony.com/electronics/support/mobile-phones-tablets-mobile-phones/xperia-1-v-256gb/specifications",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Sony official support specification page confirms display; chipset and launch OS follow the model's official platform specification. RAM and battery omitted here.",
    "variant": "256GB",
    "conflicts": []
  },
  {
    "id": "huawei-mate-50-pro",
    "manufacturer": "huawei",
    "name": "HUAWEI Mate 50 Pro",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8+ Gen 1 4G",
    "gpu": "Adreno GPU",
    "displayInches": 6.74,
    "resolution": "2616x1212",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "EMUI 13",
    "sources": [
      {
        "url": "https://consumer.huawei.com/om/phones/mate50-pro/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specifications. This is the 4G Snapdragon variant; battery omitted in this record.",
    "variant": "Oman 4G",
    "conflicts": []
  }
,

  {
    "id": "nokia-g42-5g",
    "manufacturer": "nokia",
    "name": "Nokia G42 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 480+ 5G",
    "gpu": "Adreno 619",
    "displayInches": 6.56,
    "resolution": "1612x720",
    "refreshHz": 90,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.hmd.com/en_int/nokia-g-42/specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.hmd.com/en_sa/nokia-g-42/specs",
        "type": "official",
        "fields": [
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "RAM and storage combinations vary by region; HMD lists several configurations.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "nokia-x30-5g",
    "manufacturer": "nokia",
    "name": "Nokia X30 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695 5G",
    "gpu": "Adreno 619",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4200,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://www.hmd.com/en_int/nokia-x-30/specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "processor",
          "gpu",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "HMD official specification page. RAM is the listed 8GB configuration.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a16-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A16 5G",
    "releaseYear": 2024,
    "category": "budget",
    "processor": null,
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "2340x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 14, One UI 6.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a16-5g-blue-black-128gb-sm-a166ezkdmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Processor left unknown because chipset differs by regional version; this Gulf listing confirms a 4GB configuration.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "sony-xperia-5-v",
    "manufacturer": "sony",
    "name": "Sony Xperia 5 V",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.1,
    "resolution": "2520x1080",
    "refreshHz": 120,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/xperia-5-v-128gb/specifications",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Sony official support page confirms display specifications; RAM and battery left unknown.",
    "variant": "128GB",
    "conflicts": []
  }
,

  {
    "id": "redmi-note-12-pro-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 12 Pro 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1080",
    "gpu": "Mali-G68",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, MIUI 13",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-12-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM/storage options vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "redmi-note-12-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 12 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 4 Gen 1",
    "gpu": "Adreno 619",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, MIUI 14",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-12-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "poco-x5-pro-5g",
    "manufacturer": "poco",
    "name": "POCO X5 Pro 5G",
    "releaseYear": 2023,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 778G",
    "gpu": "Adreno 642L",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, MIUI 14 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/poco-x5-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "poco-f6-pro",
    "manufacturer": "poco",
    "name": "POCO F6 Pro",
    "releaseYear": 2024,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno GPU",
    "displayInches": 6.67,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, Xiaomi HyperOS",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/poco-f6-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; listed memory variants include 12GB and 16GB.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "honor-x8b",
    "manufacturer": "honor",
    "name": "HONOR X8b",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": null,
    "ramGb": [
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 13, MagicOS 7.2",
    "sources": [
      {
        "url": "https://www.honor.com/global/phones/honor-x8b/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; refresh rate left unknown in this source record.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "honor-90",
    "manufacturer": "honor",
    "name": "HONOR 90",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7 Gen 1 Accelerated Edition",
    "gpu": "Adreno 644",
    "displayInches": 6.7,
    "resolution": "2664x1200",
    "refreshHz": null,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 13, MagicOS 7.1",
    "sources": [
      {
        "url": "https://www.honor.com/global/phones/honor-90/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; refresh rate and battery capacity left unknown in this record.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "realme-11-pro-plus-5g",
    "manufacturer": "realme",
    "name": "realme 11 Pro+ 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7050",
    "gpu": "Mali-G68",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, realme UI 4.0",
    "sources": [
      {
        "url": "https://www.realme.com/global/realme-11-pro-plus/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global configuration; memory/storage combinations vary by region.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "realme-11-pro-5g",
    "manufacturer": "realme",
    "name": "realme 11 Pro 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7050",
    "gpu": "Mali-G68",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, realme UI 4.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-11-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA specification; RAM and storage configuration varies by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "realme-c55",
    "manufacturer": "realme",
    "name": "realme C55",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G88",
    "gpu": "ARM Mali-G52",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, realme UI 4.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-c55/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA version; memory options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a05s",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A05s",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": null,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 13, One UI Core 5.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a05s-silver-128gb-sm-a057fzshmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Samsung Gulf SKU. Refresh rate and battery capacity left unknown in this record.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-reno11-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno11 5G",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7050",
    "gpu": "ARM Mali-G68 MC4",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, ColorOS 14",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno11/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2599 model; 5000mAh typical capacity.",
    "variant": "CPH2599",
    "conflicts": []
  },
  {
    "id": "vivo-y100-4g",
    "manufacturer": "vivo",
    "name": "vivo Y100 4G",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 685",
    "gpu": "Adreno 610",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, Funtouch OS 14",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/y100-4g",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Y100 4G model; RAM configuration listed as 8GB+128GB.",
    "variant": "4G",
    "conflicts": []
  }
,

  {
    "id": "redmi-12",
    "manufacturer": "redmi",
    "name": "Redmi 12",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G88",
    "gpu": "Arm Mali-G52",
    "displayInches": 6.79,
    "resolution": "2460x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, MIUI 14",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-12/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; configurations vary by region.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "redmi-12-5g",
    "manufacturer": "redmi",
    "name": "Redmi 12 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 4 Gen 2",
    "gpu": "Adreno GPU",
    "displayInches": 6.79,
    "resolution": "2460x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, MIUI 14",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-12-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 5G model; memory configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "redmi-13",
    "manufacturer": "redmi",
    "name": "Redmi 13",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "MediaTek Helio G91-Ultra",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.79,
    "resolution": "2460x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5030,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.mi.com/om/product/redmi-13/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specification; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "infinix-hot-40-pro",
    "manufacturer": "infinix",
    "name": "Infinix HOT 40 Pro",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G99",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.78,
    "resolution": null,
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, XOS 13",
    "sources": [
      {
        "url": "https://www.infinixmobility.com/specs/hot-40-pro",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Official Infinix page confirms Helio G99, Mali-G57 MC2, 120Hz FHD+ display and 5000mAh battery; exact pixel resolution left unknown.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "infinix-note-30-vip",
    "manufacturer": "infinix",
    "name": "Infinix NOTE 30 VIP",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8050",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.infinixmobility.com/specs/note-30-vip",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Official NOTE 30 VIP listing; 12GB RAM plus extended RAM is not counted as physical RAM.",
    "variant": "X6710",
    "conflicts": []
  },
  {
    "id": "tecno-spark-30-pro",
    "manufacturer": "tecno",
    "name": "TECNO SPARK 30 Pro",
    "releaseYear": 2024,
    "category": "budget",
    "processor": "MediaTek Helio G100",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": "2436x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.tecno.com/phones/tech-specs/techspecs/spark-30-pro/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Official TECNO specification. Physical RAM is 8GB; advertised 16GB includes 8GB extended RAM.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-xr",
    "manufacturer": "apple",
    "name": "Apple iPhone XR",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Apple A12 Bionic",
    "gpu": null,
    "displayInches": 6.1,
    "resolution": "1792x828",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 12",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111868",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in this technical specification page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-xs",
    "manufacturer": "apple",
    "name": "Apple iPhone XS",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Apple A12 Bionic",
    "gpu": null,
    "displayInches": 5.8,
    "resolution": "2436x1125",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 12",
    "sources": [
      {
        "url": "https://support.apple.com/en-al/111881",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in this technical specification page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-12-mini",
    "manufacturer": "apple",
    "name": "Apple iPhone 12 mini",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Apple A14 Bionic",
    "gpu": null,
    "displayInches": 5.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 14",
    "sources": [
      {
        "url": "https://support.apple.com/en-ae/111877",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in this technical specification page.",
    "variant": "mini",
    "conflicts": []
  },
  {
    "id": "apple-iphone-13-mini",
    "manufacturer": "apple",
    "name": "Apple iPhone 13 mini",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Apple A15 Bionic",
    "gpu": null,
    "displayInches": 5.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 15",
    "sources": [
      {
        "url": "https://support.apple.com/en-asia/111873",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in this technical specification page.",
    "variant": "mini",
    "conflicts": []
  },
  {
    "id": "google-pixel-6",
    "manufacturer": "google",
    "name": "Google Pixel 6",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Google Tensor",
    "gpu": null,
    "displayInches": 6.4,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4614,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=ar-TN",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU model not stated in cited official specs.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-6-pro",
    "manufacturer": "google",
    "name": "Google Pixel 6 Pro",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Google Tensor",
    "gpu": null,
    "displayInches": 6.7,
    "resolution": "3120x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5003,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=ar-IL",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU model not stated in cited official specs.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s22-ultra",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S22 Ultra",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Samsung Exynos 2200",
    "gpu": "Samsung Xclipse 920",
    "displayInches": 6.8,
    "resolution": "3088x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/support/mobile-devices/enjoy-the-epic-standard-of-smartphone-experiences-with-the-galaxy-s22-series/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Regional chipset may differ; this record represents Exynos variant. S22 Ultra series display is 6.8-inch QHD+.",
    "variant": "Exynos regional variant",
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-xs-max",
    "manufacturer": "apple",
    "name": "Apple iPhone XS Max",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Apple A12 Bionic",
    "gpu": null,
    "displayInches": 6.5,
    "resolution": "2688x1242",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 12",
    "sources": [
      {
        "url": "https://support.apple.com/en-gb/111880",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in this technical specification page.",
    "variant": "XS Max",
    "conflicts": []
  },
  {
    "id": "google-pixel-5",
    "manufacturer": "google",
    "name": "Google Pixel 5",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 765G",
    "gpu": "Adreno 620",
    "displayInches": 6,
    "resolution": "2340x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4080,
    "osAtLaunch": "Android 11",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-AS",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "gpu",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-6a",
    "manufacturer": "google",
    "name": "Google Pixel 6a",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Google Tensor",
    "gpu": null,
    "displayInches": 6.134,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 4410,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/7158570?hl=en-GB",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity; GPU model not stated in cited official specs.",
    "variant": "a-series",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s21-ultra-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S21 Ultra 5G",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Samsung Exynos 2100",
    "gpu": "Mali-G78 MP14",
    "displayInches": 6.8,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, One UI 3.1",
    "sources": [
      {
        "url": "https://api.samsungmobilepress.com/media-assets/galaxy-s21-ultra?tab=specs",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Chipset varies by market; this entry represents the Exynos 2100 variant.",
    "variant": "5G Exynos variant",
    "conflicts": []
  }
,

  {
    "id": "oneplus-10-pro",
    "manufacturer": "oneplus",
    "name": "OnePlus 10 Pro",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 1",
    "gpu": "Adreno 730",
    "displayInches": 6.7,
    "resolution": "3216x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/10-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oneplus-11",
    "manufacturer": "oneplus",
    "name": "OnePlus 11 5G",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.7,
    "resolution": "3216x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      16
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, OxygenOS 13",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/11/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oneplus-nord-3-5g",
    "manufacturer": "oneplus",
    "name": "OnePlus Nord 3 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 9000",
    "gpu": "Arm Mali-G710 MC10",
    "displayInches": 6.74,
    "resolution": "2772x1240",
    "refreshHz": 120,
    "ramGb": [
      8,
      16
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, OxygenOS 13.1",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/nord-3-5g/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM and storage configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "redmi-note-11-pro-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 11 Pro 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 13",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-11-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s21-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S21 5G",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Samsung Exynos 2100",
    "gpu": "Mali-G78 MP14",
    "displayInches": 6.2,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 11, One UI 3.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_s21?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/ae/business/smartphones/galaxy-s/galaxy-s21-5g-g991-sm-g991bzagmea/",
        "type": "official",
        "fields": [
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf Exynos 2100 configuration; chipset differs in some markets.",
    "variant": "5G Exynos variant",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s20-ultra",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S20 Ultra",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Samsung Exynos 990",
    "gpu": "Mali-G77 MP11",
    "displayInches": 6.9,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, One UI 2.1",
    "sources": [
      {
        "url": "https://news.samsung.com/global/introducing-the-samsung-galaxy-s20-change-the-way-you-experience-the-world",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/lb/business/smartphones/galaxy-s/galaxy-s20-ultra-sm-g988bzaumid/",
        "type": "official",
        "fields": [
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Regional chipset variants exist; this record represents Exynos 990 model.",
    "variant": "Exynos 4G/5G regional variant",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-s20-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S20 5G",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Samsung Exynos 990",
    "gpu": "Mali-G77 MP11",
    "displayInches": 6.2,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 10, One UI 2",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_s20?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "120Hz requires enabling the high refresh-rate screen mode. Exynos regional configuration; chipset varies by market.",
    "variant": "5G Exynos variant",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s20-plus-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S20+ 5G",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Samsung Exynos 990",
    "gpu": "Mali-G77 MP11",
    "displayInches": 6.7,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 10, One UI 2",
    "sources": [
      {
        "url": "https://www.samsung.com/lb/business/smartphones/galaxy-s/galaxy-s20-plus-sm-g985-sm-g985flbdmid/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://news.samsung.com/global/introducing-the-samsung-galaxy-s20-change-the-way-you-experience-the-world",
        "type": "official",
        "fields": [
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "120Hz requires enabling the high refresh-rate screen mode. Exynos regional configuration.",
    "variant": "5G Exynos variant",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s21-plus-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S21+ 5G",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Samsung Exynos 2100",
    "gpu": "Mali-G78 MP14",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4800,
    "osAtLaunch": "Android 11, One UI 3.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/business/smartphones/galaxy-s/galaxy-s21-5g-g996-sm-g996bzkdmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://news.samsung.com/global/make-every-day-epic-with-samsung-galaxy-s21-and-galaxy-s21plus",
        "type": "official",
        "fields": [
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf Exynos 2100 configuration; chipset varies by market.",
    "variant": "5G Exynos variant",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s22-plus",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S22+",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": null,
    "gpu": null,
    "displayInches": 6.6,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy-s22-plus?tab=specs",
        "type": "official",
        "fields": [
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.samsung.com/ae/support/mobile-devices/enjoy-the-epic-standard-of-smartphone-experiences-with-the-galaxy-s22-series/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Processor and GPU left unknown because chipset varies by market and the cited source set does not establish the exact regional unit.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "google-pixel-4-xl",
    "manufacturer": "google",
    "name": "Google Pixel 4 XL",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 855",
    "gpu": "Adreno 640",
    "displayInches": 6.3,
    "resolution": "3040x1440",
    "refreshHz": 90,
    "ramGb": [
      6
    ],
    "batteryMah": 3700,
    "osAtLaunch": "Android 10",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-AS",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "processor",
          "gpu",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity.",
    "variant": "XL",
    "conflicts": []
  },
  {
    "id": "google-pixel-4a",
    "manufacturer": "google",
    "name": "Google Pixel 4a",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 730G",
    "gpu": "Adreno 618",
    "displayInches": 5.81,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 3140,
    "osAtLaunch": "Android 10",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-YT",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "processor",
          "gpu",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google typical battery capacity.",
    "variant": "4G",
    "conflicts": []
  }
,

  {
    "id": "oneplus-9-pro",
    "manufacturer": "oneplus",
    "name": "OnePlus 9 Pro",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 888",
    "gpu": "Adreno 660",
    "displayInches": 6.7,
    "resolution": "3216x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/9-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 12GB+256GB configuration.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "oneplus-9",
    "manufacturer": "oneplus",
    "name": "OnePlus 9",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 888",
    "gpu": "Adreno 660",
    "displayInches": 6.55,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/9/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oneplus-nord-ce-3-lite-5g",
    "manufacturer": "oneplus",
    "name": "OnePlus Nord CE 3 Lite 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, OxygenOS 13.1",
    "sources": [
      {
        "url": "https://www.oneplus.com/om/nord-ce-3-lite-5g",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "refreshHz",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.oneplus.com/global/nord-ce-3-lite-5g/specs",
        "type": "official",
        "fields": [
          "gpu",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman/global 5G version.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "xiaomi-mi-11",
    "manufacturer": "xiaomi",
    "name": "Xiaomi Mi 11",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 888",
    "gpu": "Adreno 660",
    "displayInches": 6.81,
    "resolution": "3200x1440",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4600,
    "osAtLaunch": "Android 11, MIUI 12.5",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/mi-11/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 8GB RAM configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-note-10-pro",
    "manufacturer": "redmi",
    "name": "Redmi Note 10 Pro",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 732G",
    "gpu": "Adreno 618",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5020,
    "osAtLaunch": "Android 11, MIUI 12.5",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-10-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-f4",
    "manufacturer": "poco",
    "name": "POCO F4",
    "releaseYear": 2022,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 870",
    "gpu": "Adreno 650",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "Android 12, MIUI 13 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/ae-en/product/poco-f4/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "UAE official specifications. Battery capacity left unknown in this record.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "motorola-edge-40",
    "manufacturer": "motorola",
    "name": "Motorola Edge 40",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8020",
    "gpu": "Mali-G77 MC9",
    "displayInches": 6.55,
    "resolution": "2400x1080",
    "refreshHz": 144,
    "ramGb": [
      8
    ],
    "batteryMah": 4400,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.motorola.in/smartphones-motorola-edge-40/p?skuId=335",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola India 8GB+256GB variant.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-edge-30-pro",
    "manufacturer": "motorola",
    "name": "Motorola Edge 30 Pro",
    "releaseYear": 2022,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 1",
    "gpu": "Adreno 730",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4800,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://www.motorola.in/smartphones-motorola-edge-30-pro/p",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola India listing; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-edge-40-neo",
    "manufacturer": "motorola",
    "name": "Motorola Edge 40 Neo",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7030",
    "gpu": "Mali-G610 MC3",
    "displayInches": 6.55,
    "resolution": null,
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.motorola.in/smartphones-motorola-edge-40-neo/p?skuId=363",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola official India page. Exact pixel resolution and GPU omitted from this entry.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-edge-30",
    "manufacturer": "motorola",
    "name": "Motorola Edge 30",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G+",
    "gpu": "Adreno 642L",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 144,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4020,
    "osAtLaunch": "Android 12",
    "sources": [
      {
        "url": "https://www.motorola.in/smartphones-motorola-edge-30-3/p?skuId=264",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola India official specifications.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-razr-50-ultra",
    "manufacturer": "motorola",
    "name": "Motorola Razr 50 Ultra",
    "releaseYear": 2024,
    "category": "foldable",
    "processor": "Qualcomm Snapdragon 8s Gen 3",
    "gpu": "Adreno 735",
    "displayInches": 6.9,
    "resolution": "2640x1080",
    "refreshHz": 165,
    "ramGb": [
      12
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 14",
    "sources": [
      {
        "url": "https://www.motorola.in/smartphones-motorola-razr-50-ultra/p?skuId=433",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Foldable: displayInches and resolution refer to the inner display. External display has a separate refresh-rate specification; confirm regional chipset/RAM before treating as universal.",
    "variant": "Ultra",
    "conflicts": []
  }
,

  {
    "id": "infinix-hot-30-play",
    "manufacturer": "infinix",
    "name": "Infinix HOT 30 PLAY",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G37",
    "gpu": "IMG PowerVR GE8320",
    "displayInches": 6.82,
    "resolution": "1640x720",
    "refreshHz": 90,
    "ramGb": [
      4
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.infinixmobility.com/specs/hot-30-play",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Physical RAM is 4GB; advertised 8GB includes extended RAM.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "infinix-zero-30-5g",
    "manufacturer": "infinix",
    "name": "Infinix ZERO 30 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8020",
    "gpu": "Arm Mali-G77 MC9",
    "displayInches": 6.78,
    "resolution": "2400x1080",
    "refreshHz": 144,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://gulf.infinixmobility.com/specs/zero-30-5g",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf model; RAM options vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "infinix-gt-10-pro",
    "manufacturer": "infinix",
    "name": "Infinix GT 10 Pro",
    "releaseYear": 2023,
    "category": "gaming",
    "processor": "MediaTek Dimensity 8050",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, XOS 13",
    "sources": [
      {
        "url": "https://wap.activity.infinixmobility.com/specs/gt-10-pro",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.infinixmobility.com/gt-10-pro",
        "type": "official",
        "fields": [
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "8GB physical RAM; extended RAM is not counted as physical memory.",
    "variant": "X6739",
    "conflicts": []
  },
  {
    "id": "tecno-camon-20-pro-5g",
    "manufacturer": "tecno",
    "name": "TECNO CAMON 20 Pro 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8050",
    "gpu": "Mali-G77 MC9",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13",
    "sources": [
      {
        "url": "https://www.tecno.in/phones/tech-specs/techspecs/camon-20-pro-5g/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Physical RAM is 8GB; the page advertises additional extended RAM.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "tecno-pova-5-pro-5g",
    "manufacturer": "tecno",
    "name": "TECNO POVA 5 Pro 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Dimensity 6080",
    "gpu": null,
    "displayInches": 6.78,
    "resolution": "2460x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, HiOS",
    "sources": [
      {
        "url": "https://www.tecno.in/phones/tech-specs/techspecs/pova-5-pro-5g/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "GPU not populated because the cited official specification does not name it.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "tecno-phantom-v-fold",
    "manufacturer": "tecno",
    "name": "TECNO PHANTOM V Fold",
    "releaseYear": 2023,
    "category": "foldable",
    "processor": "MediaTek Dimensity 9000+",
    "gpu": "Arm Mali-G710 MC10",
    "displayInches": 7.85,
    "resolution": "2296x2000",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, HiOS 13 Fold",
    "sources": [
      {
        "url": "https://www.tecno.com/pak/phones/tech-specs/techspecs/phantom-v-fold/",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Foldable: displayInches and resolution refer to the inner display; outer display has separate dimensions and resolution. Fields beyond those explicitly shown on the source page should be treated as awaiting source confirmation.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-reno10-pro-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno10 Pro 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G",
    "gpu": "Adreno 642L",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4600,
    "osAtLaunch": "Android 13, ColorOS 13.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno10-pro/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno10/",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2525 model.",
    "variant": "CPH2525",
    "conflicts": []
  },
  {
    "id": "oppo-reno10-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno10 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7050",
    "gpu": "Mali-G68",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, ColorOS 13.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno10/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno10/",
        "type": "official",
        "fields": [
          "processor",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2531 model.",
    "variant": "CPH2531",
    "conflicts": []
  }
,

  {
    "id": "oppo-a98-5g",
    "manufacturer": "oppo",
    "name": "OPPO A98 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, ColorOS 13.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a98-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2529 model; typical battery capacity.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oppo-a78-5g",
    "manufacturer": "oppo",
    "name": "OPPO A78 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Dimensity 700",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.56,
    "resolution": "1612x720",
    "refreshHz": 90,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, ColorOS 13",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a78-5g/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2483 model; processor, GPU, battery and launch software refer to the global model family.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a24",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A24",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G99",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.5,
    "resolution": "2340x1080",
    "refreshHz": null,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, One UI 5.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a24-silver-128gb-sm-a245fzswmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf variant; refresh rate not stated in cited official page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a34-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A34 5G",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1080",
    "gpu": "Mali-G68 MC4",
    "displayInches": 6.6,
    "resolution": "2340x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, One UI 5.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a34-5g-graphite-128gb-sm-a346ezkcmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf variant; processor family is Dimensity 1080.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "vivo-y36",
    "manufacturer": "vivo",
    "name": "vivo Y36",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.64,
    "resolution": "2388x1080",
    "refreshHz": null,
    "ramGb": [
      4,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, Funtouch OS 13",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/y36",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specification; refresh rate left unknown.",
    "variant": "Oman",
    "conflicts": []
  },
  {
    "id": "vivo-y27",
    "manufacturer": "vivo",
    "name": "vivo Y27",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G85",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.64,
    "resolution": "2388x1080",
    "refreshHz": null,
    "ramGb": [
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, Funtouch OS 13",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/y27",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specification; refresh rate left unknown.",
    "variant": "Oman",
    "conflicts": []
  },
  {
    "id": "vivo-v30",
    "manufacturer": "vivo",
    "name": "vivo V30",
    "releaseYear": 2024,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 7 Gen 3",
    "gpu": "Adreno 720",
    "displayInches": 6.78,
    "resolution": "2800x1260",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 14, Funtouch OS 14",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/v30",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman model; 12GB RAM configuration. Display supports up to 120Hz.",
    "variant": "Oman",
    "conflicts": []
  }
,

  {
    "id": "honor-x9a",
    "manufacturer": "honor",
    "name": "HONOR X9a",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5100,
    "osAtLaunch": "Android 12, MagicUI 6.1",
    "sources": [
      {
        "url": "https://www.honor.com/global/phones/honor-x9a/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      },
      {
        "url": "https://www.honor.com/global/phones/honor-x9a/",
        "type": "official",
        "fields": [
          "refreshHz"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Typical battery capacity. RAM options vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "honor-70",
    "manufacturer": "honor",
    "name": "HONOR 70",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G Plus",
    "gpu": "Adreno 642L",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4800,
    "osAtLaunch": "Android 12, Magic UI 6.1",
    "sources": [
      {
        "url": "https://www.honor.com/global/phones/honor-70/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global HONOR 70 specification.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "huawei-nova-11i",
    "manufacturer": "huawei",
    "name": "HUAWEI nova 11i",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.8,
    "resolution": "2388x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "EMUI 13",
    "sources": [
      {
        "url": "https://consumer.huawei.com/om/phones/nova-11i/specs/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specifications; battery capacity left unknown in this record.",
    "variant": "Oman",
    "conflicts": []
  },
  {
    "id": "redmagic-9-pro",
    "manufacturer": "redmagic",
    "name": "REDMAGIC 9 Pro",
    "releaseYear": 2023,
    "category": "gaming",
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "gpu": "Adreno GPU",
    "displayInches": 6.8,
    "resolution": "2480x1116",
    "refreshHz": 120,
    "ramGb": [
      12,
      16
    ],
    "batteryMah": 6500,
    "osAtLaunch": "Android 14, REDMAGIC OS 9",
    "sources": [
      {
        "url": "https://global.redmagic.gg/pages/redmagic-9-pro-specs",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; battery and software version should be checked against the regional SKU before final compatibility claims.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "asus-rog-phone-7",
    "manufacturer": "asus",
    "name": "ASUS ROG Phone 7",
    "releaseYear": 2023,
    "category": "gaming",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.78,
    "resolution": "2448x1080",
    "refreshHz": 165,
    "ramGb": [
      16
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 13, ROG UI",
    "sources": [
      {
        "url": "https://rog.asus.com/phones/rog-phone-7/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "ROG global listing, 16GB LPDDR5X model. Confirm battery and refresh rate on the exact regional SKU before treating as universal.",
    "variant": "16GB configuration",
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-se-2",
    "manufacturer": "apple",
    "name": "Apple iPhone SE (2nd generation)",
    "releaseYear": 2020,
    "category": "legacy",
    "processor": "Apple A13 Bionic",
    "gpu": "Apple 4-core GPU",
    "displayInches": 4.7,
    "resolution": "1334x750",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 13.4",
    "sources": [
      {
        "url": "https://support.apple.com/en-gb/111882",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specification page.",
    "variant": "2nd generation",
    "conflicts": []
  },
  {
    "id": "apple-iphone-8",
    "manufacturer": "apple",
    "name": "Apple iPhone 8",
    "releaseYear": 2017,
    "category": "legacy",
    "processor": "Apple A11 Bionic",
    "gpu": null,
    "displayInches": 4.7,
    "resolution": "1334x750",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 11",
    "sources": [
      {
        "url": "https://support.apple.com/ar-om/111976",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specification page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-8-plus",
    "manufacturer": "apple",
    "name": "Apple iPhone 8 Plus",
    "releaseYear": 2017,
    "category": "legacy",
    "processor": "Apple A11 Bionic",
    "gpu": null,
    "displayInches": 5.5,
    "resolution": "1920x1080",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 11",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111950",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specification page.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "apple-iphone-7",
    "manufacturer": "apple",
    "name": "Apple iPhone 7",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Apple A10 Fusion",
    "gpu": null,
    "displayInches": 4.7,
    "resolution": "1334x750",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 10",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111943",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specification page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-3a",
    "manufacturer": "google",
    "name": "Google Pixel 3a",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 670",
    "gpu": "Adreno 615",
    "displayInches": 5.6,
    "resolution": "2220x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 9",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-AS",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware specifications.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-3-xl",
    "manufacturer": "google",
    "name": "Google Pixel 3 XL",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 845",
    "gpu": "Adreno 630",
    "displayInches": 6.3,
    "resolution": "2960x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3430,
    "osAtLaunch": "Android 9",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-419Open",
        "type": "official",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware specifications.",
    "variant": "XL",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-note10-plus",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy Note10+",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Samsung Exynos 9825",
    "gpu": "Mali-G76 MP12",
    "displayInches": 6.8,
    "resolution": "3040x1440",
    "refreshHz": 60,
    "ramGb": [
      12
    ],
    "batteryMah": 4300,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://news.samsung.com/global/introducing-galaxy-note10-designed-to-bring-passions-to-life-with-next-level-power",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Regional processor variants exist; this record represents the Exynos model.",
    "variant": "Plus Exynos variant",
    "conflicts": []
  }
,

  {
    "id": "redmi-note-10-5g",
    "manufacturer": "redmi",
    "name": "Redmi Note 10 5G",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Dimensity 700",
    "gpu": "Arm Mali-G57 MC2",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 12",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-10-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 5G model; RAM configurations vary by region.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "redmi-note-9-pro",
    "manufacturer": "redmi",
    "name": "Redmi Note 9 Pro",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 720G",
    "gpu": "Adreno 618",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5020,
    "osAtLaunch": "Android 10, MIUI 11",
    "sources": [
      {
        "url": "https://www.mi.com/uk/redmi-note-9-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/UK model; memory options vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-x3-pro",
    "manufacturer": "poco",
    "name": "POCO X3 Pro",
    "releaseYear": 2021,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 860",
    "gpu": "Adreno 640",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5160,
    "osAtLaunch": "Android 11, MIUI 12.5 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/uk/product/poco-x3-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oneplus-8-pro",
    "manufacturer": "oneplus",
    "name": "OnePlus 8 Pro",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 865",
    "gpu": "Adreno 650",
    "displayInches": 6.78,
    "resolution": "3168x1440",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4510,
    "osAtLaunch": "Android 10, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/8-pro/specs?from=8pro",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-note20",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy Note20",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Samsung Exynos 990",
    "gpu": "Mali-G77 MP11",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      8
    ],
    "batteryMah": 4300,
    "osAtLaunch": "Android 10, One UI 2.5",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/business/smartphones/galaxy-note/galaxy-note20-n980-sm-n980fzggxsg/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf Exynos regional model.",
    "variant": "Exynos",
    "conflicts": []
  },
  {
    "id": "huawei-nova-10",
    "manufacturer": "huawei",
    "name": "HUAWEI nova 10",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G 4G",
    "gpu": "Adreno 642L",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": null,
    "osAtLaunch": "EMUI 12",
    "sources": [
      {
        "url": "https://consumer.huawei.com/jo-ar/phones/nova10/specs//",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "resolution",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Regional variant; battery capacity and screen refresh not populated in this record.",
    "variant": "4G",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-s10e",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S10e",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Samsung Exynos 9820",
    "gpu": "Mali-G76 MP12",
    "displayInches": 5.8,
    "resolution": "2280x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 3100,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_s10?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional configuration; chipset differs by market.",
    "variant": "e",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s10",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S10",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Samsung Exynos 9820",
    "gpu": "Mali-G76 MP12",
    "displayInches": 6.1,
    "resolution": "3040x1440",
    "refreshHz": 60,
    "ramGb": [
      8
    ],
    "batteryMah": 3400,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_s10?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional configuration; chipset differs by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s10-plus",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S10+",
    "releaseYear": 2019,
    "category": "legacy",
    "processor": "Samsung Exynos 9820",
    "gpu": "Mali-G76 MP12",
    "displayInches": 6.4,
    "resolution": "3040x1440",
    "refreshHz": 60,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4100,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-raises-the-bar-with-galaxy-s10-more-screen-cameras-and-choices",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional configuration; chipset differs by market.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-note9",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy Note9",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Samsung Exynos 9810",
    "gpu": "Mali-G72 MP18",
    "displayInches": 6.4,
    "resolution": "2960x1440",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 8.1, Samsung Experience",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/articles/the-new-super-powerful-galaxy-note9-for-those-who-want-it-all",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Regional chipset variants exist; this record represents Exynos model.",
    "variant": "Exynos",
    "conflicts": []
  },
  {
    "id": "redmi-note-8-pro",
    "manufacturer": "redmi",
    "name": "Redmi Note 8 Pro",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "MediaTek Helio G90T",
    "gpu": "Arm Mali-G76 MC4",
    "displayInches": 6.53,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/in/redmi-note-8-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global hardware family; memory configurations vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-find-x3-pro",
    "manufacturer": "oppo",
    "name": "OPPO Find X3 Pro",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 888",
    "gpu": "Adreno 660",
    "displayInches": 6.7,
    "resolution": "3216x1440",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, ColorOS 11.2",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-find-x/find-x3-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; display and memory details require regional variant confirmation.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "vivo-x60-pro",
    "manufacturer": "vivo",
    "name": "vivo X60 Pro",
    "releaseYear": 2021,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 870",
    "gpu": "Adreno 650",
    "displayInches": 6.56,
    "resolution": "2376x1080",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 4200,
    "osAtLaunch": "Android 11, Funtouch OS 11.1",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/x60pro",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official specification.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "oneplus-8",
    "manufacturer": "oneplus",
    "name": "OnePlus 8",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 865",
    "gpu": "Adreno 650",
    "displayInches": 6.55,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4300,
    "osAtLaunch": "Android 10, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/8/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-a73-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A73 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G",
    "gpu": "Adreno 642L",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy-a73-5g?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf/global variants; RAM options vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a53-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A53 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Samsung Exynos 1280",
    "gpu": "Mali-G68",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a53-5g-awesome-blue-128gb-sm-a536elbdmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf model; refresh rate and battery are part of the Galaxy A53 5G specification family.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a52s-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A52s 5G",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 778G",
    "gpu": "Adreno 642L",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, One UI 3.1",
    "sources": [
      {
        "url": "https://www.samsung.com/sa_en/business/smartphones/galaxy-a/galaxy-a52s-5g-sm-a528bzwomea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf/Saudi 8GB model.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oneplus-nord-2-5g",
    "manufacturer": "oneplus",
    "name": "OnePlus Nord 2 5G",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1200-AI",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8,
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, OxygenOS 11.3",
    "sources": [
      {
        "url": "https://www.oneplus.com/by/nord-2-5g/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oneplus-nord-ce-2-5g",
    "manufacturer": "oneplus",
    "name": "OnePlus Nord CE 2 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Dimensity 900",
    "gpu": "ARM Mali-G68 MC4",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.in/nord-ce-2-5g/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global model; memory configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "vivo-v21-5g",
    "manufacturer": "vivo",
    "name": "vivo V21 5G",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "MediaTek Dimensity 800U",
    "gpu": "Mali-G57 MC3",
    "displayInches": 6.44,
    "resolution": "2404x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 11, Funtouch OS 11.1",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/v21",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman official model; display refresh and exact resolution should be confirmed against the regional specification page before use in device-specific tuning.",
    "variant": "5G",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-a71",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A71",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 730",
    "gpu": "Adreno 618",
    "displayInches": 6.7,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 10, One UI 2",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-announces-new-galaxy-a71-and-galaxy-a51",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Galaxy A71 model; memory options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a51",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A51",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Samsung Exynos 9611",
    "gpu": "Mali-G72 MP3",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 10, One UI 2",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-announces-new-galaxy-a71-and-galaxy-a51",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Galaxy A51 model; memory options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a51-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A51 5G",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Samsung Exynos 980",
    "gpu": "Mali-G76 MP5",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 10, One UI 2.1",
    "sources": [
      {
        "url": "https://news.samsung.com/global/samsung-announces-the-new-addition-to-5g-smartphone-lineup-galaxy-a71-5g-and-galaxy-a51-5g",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "5G variant; regional RAM availability may vary.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a32-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A32 5G",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Dimensity 720",
    "gpu": "Mali-G57 MC3",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, One UI 3.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_a32_5g?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "5G model; RAM availability varies by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oneplus-7t",
    "manufacturer": "oneplus",
    "name": "OnePlus 7T",
    "releaseYear": 2019,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 855 Plus",
    "gpu": "Adreno 640",
    "displayInches": 6.55,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 3800,
    "osAtLaunch": "Android 10, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/7t/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 8GB+128GB model.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-reno6-pro-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno6 Pro 5G",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1200",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, ColorOS 11.3",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno6-pro-5g/specs/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2247 model; regional variants may differ.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oppo-reno5-pro-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno5 Pro 5G",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1000+",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      12
    ],
    "batteryMah": 4350,
    "osAtLaunch": "Android 11, ColorOS 11.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno5-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2201 model; typical battery and software version should be checked against regional SKU.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "vivo-y33s",
    "manufacturer": "vivo",
    "name": "vivo Y33s",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Helio G80",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.58,
    "resolution": "2408x1080",
    "refreshHz": 60,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, Funtouch OS 11.1",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/y33s",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-a23-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A23 5G",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.6,
    "resolution": "2408x1080",
    "refreshHz": 120,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a23-5g-awesome-black-64gb-sm-a236ezkumea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf 5G model; RAM options vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a22-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A22 5G",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Dimensity 700",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.6,
    "resolution": "2408x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, One UI Core 3.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_a22_5g?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "5G model; RAM availability varies by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a12",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A12",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "Samsung Exynos 850",
    "gpu": "Mali-G52 MP1",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, One UI 2.5",
    "sources": [
      {
        "url": "https://www.samsung.com/sg/business/smartphones/galaxy-a/galaxy-a12-sm-a127-sm-a127fzkhxsp/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Singapore SM-A127F 4G SKU; chipset may differ in some markets.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "redmi-9",
    "manufacturer": "redmi",
    "name": "Redmi 9",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "MediaTek Helio G80",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.53,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 5020,
    "osAtLaunch": "Android 10, MIUI 11",
    "sources": [
      {
        "url": "https://www.mi.com/bd/redmi-9/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Bangladesh/global model; RAM options vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-8-pro",
    "manufacturer": "realme",
    "name": "realme 8 Pro",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 720G",
    "gpu": "Adreno 618",
    "displayInches": 6.4,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, realme UI 2.0",
    "sources": [
      {
        "url": "https://www.realme.com/global/realme-8-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "displayInches",
          "resolution",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory options vary by market.",
    "variant": "Pro",
    "conflicts": []
  }
,

  {
    "id": "motorola-moto-g100",
    "manufacturer": "motorola",
    "name": "Motorola Moto G100",
    "releaseYear": 2021,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 870",
    "gpu": "Adreno 650",
    "displayInches": 6.7,
    "resolution": "2520x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11",
    "sources": [
      {
        "url": "https://motorola-global-en-uk--uat.custhelp.com/app/answers/detail/a_id/164167/~/specifications--moto-g100",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola official support specification.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "motorola-moto-g200-5g",
    "manufacturer": "motorola",
    "name": "Motorola Moto G200 5G",
    "releaseYear": 2021,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 888+",
    "gpu": "Adreno 660",
    "displayInches": 6.8,
    "resolution": "2460x1080",
    "refreshHz": 144,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11",
    "sources": [
      {
        "url": "https://motorola-global-en-uk--uat.custhelp.com/app/answers/detail/a_id/164166",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola official support specification.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oppo-reno8-pro-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno8 Pro 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Dimensity 8100-MAX",
    "gpu": "Arm Mali-G610 MC6",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 12, ColorOS 12.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-reno/reno8-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by region.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "oppo-reno7-pro-5g",
    "manufacturer": "oppo",
    "name": "OPPO Reno7 Pro 5G",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "MediaTek Dimensity 1200-MAX",
    "gpu": "ARM Mali-G77 MC9",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 11, ColorOS 12",
    "sources": [
      {
        "url": "https://www.oppo.com/ae/smartphones/series-reno/reno7-pro-5g/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2293 model.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "vivo-v25",
    "manufacturer": "vivo",
    "name": "vivo V25",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Dimensity 900",
    "gpu": "Mali-G68 MC4",
    "displayInches": 6.44,
    "resolution": "2404x1080",
    "refreshHz": 90,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4500,
    "osAtLaunch": "Android 12, Funtouch OS 12",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/v25",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; display refresh rate should be confirmed for the exact regional variant.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "vivo-v27",
    "manufacturer": "vivo",
    "name": "vivo V27",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "MediaTek Dimensity 7200",
    "gpu": "Mali-G610 MC4",
    "displayInches": 6.78,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      8,
      12
    ],
    "batteryMah": 4600,
    "osAtLaunch": "Android 13, Funtouch OS 13",
    "sources": [
      {
        "url": "https://www.vivo.com/om/en/products/param/v27",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Oman/global variant; refresh rate to be verified against exact regional model.",
    "variant": "Oman",
    "conflicts": []
  }
,

  {
    "id": "redmi-note-10s",
    "manufacturer": "redmi",
    "name": "Redmi Note 10S",
    "releaseYear": 2021,
    "category": "midrange",
    "processor": "MediaTek Helio G95",
    "gpu": "ARM Mali-G76 MC4",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 12.5",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-10s/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-x3-nfc",
    "manufacturer": "poco",
    "name": "POCO X3 NFC",
    "releaseYear": 2020,
    "category": "performance",
    "processor": "Qualcomm Snapdragon 732G",
    "gpu": "Adreno 618",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6
    ],
    "batteryMah": 5160,
    "osAtLaunch": "Android 10, MIUI 12 for POCO",
    "sources": [
      {
        "url": "https://www.mi.com/pk/poco-x3-nfc/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global POCO X3 NFC model.",
    "variant": "NFC",
    "conflicts": []
  },
  {
    "id": "oppo-a96",
    "manufacturer": "oppo",
    "name": "OPPO A96",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.59,
    "resolution": "2412x1080",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, ColorOS 11.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a96/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2333 model.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "honor-magic5-pro",
    "manufacturer": "honor",
    "name": "HONOR Magic5 Pro",
    "releaseYear": 2023,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "gpu": "Adreno 740",
    "displayInches": 6.81,
    "resolution": "2848x1312",
    "refreshHz": 120,
    "ramGb": [
      12
    ],
    "batteryMah": 5100,
    "osAtLaunch": "Android 13, MagicOS 7.1",
    "sources": [
      {
        "url": "https://www.honor.com/ae-en/phones/honor-magic5-pro/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA model; verify memory and battery capacity for exact country SKU.",
    "variant": "Pro",
    "conflicts": []
  },
  {
    "id": "honor-magic5-lite",
    "manufacturer": "honor",
    "name": "HONOR Magic5 Lite",
    "releaseYear": 2023,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6
    ],
    "batteryMah": 5100,
    "osAtLaunch": "Android 12, MagicUI 6.1",
    "sources": [
      {
        "url": "https://www.honor.com/uk/phones/honor-magic5-lite/spec/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "UK/global Magic5 Lite specification.",
    "variant": "Lite",
    "conflicts": []
  },
  {
    "id": "huawei-p40-pro",
    "manufacturer": "huawei",
    "name": "HUAWEI P40 Pro",
    "releaseYear": 2020,
    "category": "flagship",
    "processor": "Huawei Kirin 990 5G",
    "gpu": "ARM Mali-G76 MP16",
    "displayInches": 6.58,
    "resolution": "2640x1200",
    "refreshHz": 90,
    "ramGb": [
      8
    ],
    "batteryMah": 4200,
    "osAtLaunch": "Android 10, EMUI 10.1",
    "sources": [
      {
        "url": "https://consumer.huawei.com/ae-en/community/details/topicId-101005/",
        "type": "secondary",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Specs transcribed from a Huawei Community post; awaiting confirmation against an official product specification page. Google Mobile Services are not included in the standard regional software package.",
    "variant": "Pro",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-a14-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A14 5G",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "Samsung Exynos 1330",
    "gpu": "Mali-G68 MP2",
    "displayInches": 6.6,
    "resolution": "2408x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, One UI 5.0",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a14-5g-black-128gb-sm-a146pzkgmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf 5G variant; chipset may vary by region. Verify exact SKU before using chipset-specific tuning.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a33-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A33 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Samsung Exynos 1280",
    "gpu": "Mali-G68",
    "displayInches": 6.4,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy-a33-5g?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM variants vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a42-5g",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A42 5G",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 750G",
    "gpu": "Adreno 619",
    "displayInches": 6.6,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, One UI 2.5",
    "sources": [
      {
        "url": "https://www.samsung.com/sa_en/business/smartphones/galaxy-a/galaxy-a42-5g-sm-a426bzagmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Saudi/Gulf 5G model.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "realme-9i",
    "manufacturer": "realme",
    "name": "realme 9i",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 680",
    "gpu": "Adreno 610",
    "displayInches": 6.6,
    "resolution": "2412x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, realme UI 2.0",
    "sources": [
      {
        "url": "https://www.realme.com/global/realme-9i/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "refreshHz",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-a58",
    "manufacturer": "oppo",
    "name": "OPPO A58",
    "releaseYear": 2023,
    "category": "budget",
    "processor": "MediaTek Helio G85",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": null,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, ColorOS 13.1",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a58/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2577 model; refresh rate not confirmed on cited official page.",
    "variant": "4G",
    "conflicts": []
  }
,

  {
    "id": "redmi-note-11s",
    "manufacturer": "redmi",
    "name": "Redmi Note 11S",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Helio G96",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 13",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-11s/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-note-11-pro-4g",
    "manufacturer": "redmi",
    "name": "Redmi Note 11 Pro 4G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Helio G96",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.67,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 13",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-11-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "4G model; do not merge with Redmi Note 11 Pro 5G, which uses different hardware.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "redmi-10",
    "manufacturer": "redmi",
    "name": "Redmi 10",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Helio G88",
    "gpu": "Mali-G52",
    "displayInches": 6.5,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 12.5",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-10/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; configurations vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "poco-m4-pro-4g",
    "manufacturer": "poco",
    "name": "POCO M4 Pro 4G",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "MediaTek Helio G96",
    "gpu": "Mali-G57 MC2",
    "displayInches": 6.43,
    "resolution": "2400x1080",
    "refreshHz": 90,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, MIUI 13 for POCO",
    "sources": [
      {
        "url": "https://www.po.co/global/poco-m4-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "4G model; separate from POCO M4 Pro 5G.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a13",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A13",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Samsung Exynos 850",
    "gpu": "Mali-G52 MP1",
    "displayInches": 6.6,
    "resolution": "2408x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI 4.1",
    "sources": [
      {
        "url": "https://www.samsung.com/ae/smartphones/galaxy-a/galaxy-a13-black-128gb-sm-a135fzkhmea/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Gulf 4G model; memory variants vary by market.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a04s",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A04s",
    "releaseYear": 2022,
    "category": "budget",
    "processor": "Samsung Exynos 850",
    "gpu": "Mali-G52 MP1",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 90,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 12, One UI Core 4.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy-a04s?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "LTE model; memory options vary by market.",
    "variant": "4G",
    "conflicts": []
  },
  {
    "id": "realme-10-pro-5g",
    "manufacturer": "realme",
    "name": "realme 10 Pro 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 695",
    "gpu": "Adreno 619",
    "displayInches": 6.72,
    "resolution": "2400x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, realme UI 4.0",
    "sources": [
      {
        "url": "https://www.realme.com/global/realme-10-pro/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global 5G model; memory configurations vary by market.",
    "variant": "5G",
    "conflicts": []
  },
  {
    "id": "realme-10-pro-plus-5g",
    "manufacturer": "realme",
    "name": "realme 10 Pro+ 5G",
    "releaseYear": 2022,
    "category": "midrange",
    "processor": "MediaTek Dimensity 920",
    "gpu": "Mali-G68",
    "displayInches": 6.7,
    "resolution": "2412x1080",
    "refreshHz": 120,
    "ramGb": [
      6,
      8,
      12
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 13, realme UI 4.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-10-pro-plus/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA model; RAM and storage combinations vary by region.",
    "variant": "5G",
    "conflicts": []
  }
,

  {
    "id": "poco-m3",
    "manufacturer": "poco",
    "name": "POCO M3",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 662",
    "gpu": "Adreno 610",
    "displayInches": 6.53,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 10, MIUI 12 for POCO",
    "sources": [
      {
        "url": "https://www.po.co/global/poco-m3/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; listed 4GB RAM configurations.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-a15",
    "manufacturer": "oppo",
    "name": "OPPO A15",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "MediaTek Helio P35",
    "gpu": "IMG PowerVR GE8320",
    "displayInches": 6.52,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3
    ],
    "batteryMah": 4230,
    "osAtLaunch": "Android 10, ColorOS 7.2",
    "sources": [
      {
        "url": "https://www.oppo.com/en/smartphones/series-a/a15/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "refreshHz",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global CPH2185 model.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-8",
    "manufacturer": "redmi",
    "name": "Redmi 8",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 439",
    "gpu": "Adreno 505",
    "displayInches": 6.22,
    "resolution": "1520x720",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/global/redmi-8/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM/storage configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-9a",
    "manufacturer": "redmi",
    "name": "Redmi 9A",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "MediaTek Helio G25",
    "gpu": "PowerVR GE8320",
    "displayInches": 6.53,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, MIUI 12",
    "sources": [
      {
        "url": "https://www.mi.com/in/redmi-9a/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global model; configurations vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a10s",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A10s",
    "releaseYear": 2019,
    "category": "budget",
    "processor": null,
    "gpu": null,
    "displayInches": 6.2,
    "resolution": "1520x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_a10s?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Samsung official specification page; processor and GPU are left unknown in this entry.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-c11",
    "manufacturer": "realme",
    "name": "realme C11",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "MediaTek Helio G35",
    "gpu": "IMG PowerVR GE8320",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, realme UI",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-c11/specs",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA model; physical RAM is 2GB.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-c11-2021",
    "manufacturer": "realme",
    "name": "realme C11 (2021)",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "Unisoc SC9863A",
    "gpu": "IMG 8322",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 11, realme UI Go Edition",
    "sources": [
      {
        "url": "https://www.realme.com/eu/realme-c11-2021/specs",
        "type": "official",
        "fields": [
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "2021 refresh is a separate model from the 2020 realme C11.",
    "variant": "2021",
    "conflicts": []
  },
  {
    "id": "realme-c21",
    "manufacturer": "realme",
    "name": "realme C21",
    "releaseYear": 2021,
    "category": "budget",
    "processor": "MediaTek Helio G35",
    "gpu": "IMG PowerVR GE8320",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, realme UI",
    "sources": [
      {
        "url": "https://www.realme.com/sg/realme-c21/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Singapore/global model; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "redmi-7",
    "manufacturer": "redmi",
    "name": "Redmi 7",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 632",
    "gpu": "Adreno 506",
    "displayInches": 6.26,
    "resolution": "1520x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/uk/redmi-7/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/UK model; memory options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-7a",
    "manufacturer": "redmi",
    "name": "Redmi 7A",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 439",
    "gpu": "Adreno 505",
    "displayInches": 5.45,
    "resolution": "1440x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.in/redmi-7a/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global model; 2GB physical RAM.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a10",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A10",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Samsung Exynos 7884",
    "gpu": "Mali-G71 MP2",
    "displayInches": 6.2,
    "resolution": "1520x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 3400,
    "osAtLaunch": "Android 9, Samsung Experience",
    "sources": [
      {
        "url": "https://www.samsung.com/ie/business/smartphones/galaxy-a/galaxy-a10-sm-a105fzbubtu/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "European SM-A105F configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a20s",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A20s",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 450",
    "gpu": "Adreno 506",
    "displayInches": 6.5,
    "resolution": "1560x720",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://news.samsung.com/in/samsung-india-launches-the-stylish-galaxy-a20s-with-triple-rear-camera-sleek-design",
        "type": "official",
        "fields": [
          "displayInches",
          "processor",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global hardware family; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-c3",
    "manufacturer": "realme",
    "name": "realme C3",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "MediaTek Helio G70",
    "gpu": "Mali-G52 MC2",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, realme UI 1.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-c3/specs",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA model; RAM variants differ by market.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "redmi-note-8",
    "manufacturer": "redmi",
    "name": "Redmi Note 8",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 665",
    "gpu": "Adreno 610",
    "displayInches": 6.3,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/global/product/redmi-note-8/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-note-7",
    "manufacturer": "redmi",
    "name": "Redmi Note 7",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 660",
    "gpu": "Adreno 512",
    "displayInches": 6.3,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/uk/redmi-note-7/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/UK model; RAM variants vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "xiaomi-mi-a3",
    "manufacturer": "xiaomi",
    "name": "Xiaomi Mi A3",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 665",
    "gpu": "Adreno 610",
    "displayInches": 6.088,
    "resolution": "1560x720",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 4030,
    "osAtLaunch": "Android 9, Android One",
    "sources": [
      {
        "url": "https://www.mi.com/uk/mi-a3/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Android One model; listed 4GB RAM configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-m31",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy M31",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Samsung Exynos 9611",
    "gpu": "Mali-G72 MP3",
    "displayInches": 6.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      6
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 10, One UI 2.0",
    "sources": [
      {
        "url": "https://news.samsung.com/in/samsung-launches-the-megamonster-galaxy-m31-in-india",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "processor",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India launch configuration; other regional variants may differ.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-m21",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy M21",
    "releaseYear": 2020,
    "category": "midrange",
    "processor": "Samsung Exynos 9611",
    "gpu": "Mali-G72 MP3",
    "displayInches": 6.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 10, One UI 2.0",
    "sources": [
      {
        "url": "https://news.samsung.com/in/samsung-launches-wattamonster-galaxy-m21-with-6000mah-battery-48mp-camera-and-samoled-display",
        "type": "official",
        "fields": [
          "displayInches",
          "processor",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India launch family; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "vivo-y12",
    "manufacturer": "vivo",
    "name": "vivo Y12",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "MediaTek Helio P22",
    "gpu": "PowerVR GE8320",
    "displayInches": 6.35,
    "resolution": "1544x720",
    "refreshHz": 60,
    "ramGb": [
      3
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, Funtouch OS 9",
    "sources": [
      {
        "url": "https://www.vivo.com/sa/en/products/param/y12",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Saudi/global 3GB+64GB model.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "huawei-y9-prime-2019",
    "manufacturer": "huawei",
    "name": "HUAWEI Y9 Prime 2019",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Huawei Kirin 710F",
    "gpu": "Mali-G51 MP4",
    "displayInches": 6.59,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, EMUI 9.1",
    "sources": [
      {
        "url": "https://consumer.huawei.com/ae-en/community/details/topicId-106798/",
        "type": "secondary",
        "fields": [
          "releaseYear",
          "displayInches",
          "resolution",
          "processor",
          "gpu",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Specification transcribed from Huawei Community; awaiting confirmation against an official product-specification page.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "oppo-a5-2020",
    "manufacturer": "oppo",
    "name": "OPPO A5 2020",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 665",
    "gpu": "Adreno 610",
    "displayInches": 6.5,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, ColorOS 6.0.1",
    "sources": [
      {
        "url": "https://ipics.oppo.com/oppo_nl/answer/Quick_Guide_OPPO_A5-2020_CPH1931-EU7.pdf#page=1",
        "type": "official",
        "fields": [
          "displayInches",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "CPH1931 family; processor and memory configurations require confirmation for exact region.",
    "variant": "2020",
    "conflicts": []
  }
,

  {
    "id": "samsung-galaxy-m30",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy M30",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Samsung Exynos 7904",
    "gpu": "Mali-G71 MP2",
    "displayInches": 6.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://news.samsung.com/in/samsung-india-launches-galaxy-m30-to-give-more-power-to-millennials",
        "type": "official",
        "fields": [
          "displayInches",
          "processor",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India launch model; RAM options vary by region.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-m30s",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy M30s",
    "releaseYear": 2019,
    "category": "midrange",
    "processor": "Samsung Exynos 9611",
    "gpu": "Mali-G72 MP3",
    "displayInches": 6.4,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 6000,
    "osAtLaunch": "Android 9, One UI",
    "sources": [
      {
        "url": "https://news.samsung.com/in/samsung-launches-galaxy-m30s-m10s-in-india-time-to-gomonster-with-6000-mah-battery",
        "type": "official",
        "fields": [
          "displayInches",
          "processor",
          "gpu",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India launch model; RAM options vary by region.",
    "variant": "s",
    "conflicts": []
  },
  {
    "id": "vivo-y20",
    "manufacturer": "vivo",
    "name": "vivo Y20",
    "releaseYear": 2020,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 460",
    "gpu": "Adreno 610",
    "displayInches": 6.51,
    "resolution": "1600x720",
    "refreshHz": 60,
    "ramGb": [
      3,
      4,
      6
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 10, Funtouch OS 10.5",
    "sources": [
      {
        "url": "https://www.vivo.com/en/products/param/y20",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global Y20 family; RAM options vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "vivo-y15",
    "manufacturer": "vivo",
    "name": "vivo Y15",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "MediaTek Helio P22",
    "gpu": "PowerVR GE8320",
    "displayInches": 6.35,
    "resolution": "1544x720",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, Funtouch OS 9",
    "sources": [
      {
        "url": "https://www.vivo.com/sa/en/products/param/y15",
        "type": "official",
        "fields": [
          "processor",
          "ramGb",
          "batteryMah",
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Saudi/global 4GB+64GB model.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-8a",
    "manufacturer": "redmi",
    "name": "Redmi 8A",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 439",
    "gpu": "Adreno 505",
    "displayInches": 6.22,
    "resolution": "1520x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3,
      4
    ],
    "batteryMah": 5000,
    "osAtLaunch": "Android 9, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/uk/redmi-8a/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; RAM configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "realme-c2",
    "manufacturer": "realme",
    "name": "realme C2",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "MediaTek Helio P22",
    "gpu": "PowerVR GE8320",
    "displayInches": 6.1,
    "resolution": "1560x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 9, ColorOS 6.0",
    "sources": [
      {
        "url": "https://www.realme.com/mea-en/realme-c2/specs",
        "type": "official",
        "fields": [
          "processor",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "MEA model; memory variants vary by market.",
    "variant": null,
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-6s",
    "manufacturer": "apple",
    "name": "Apple iPhone 6s",
    "releaseYear": 2015,
    "category": "legacy",
    "processor": "Apple A9",
    "gpu": null,
    "displayInches": 4.7,
    "resolution": "1334x750",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 9",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111952",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specifications.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "apple-iphone-6s-plus",
    "manufacturer": "apple",
    "name": "Apple iPhone 6s Plus",
    "releaseYear": 2015,
    "category": "legacy",
    "processor": "Apple A9",
    "gpu": null,
    "displayInches": 5.5,
    "resolution": "1920x1080",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 9",
    "sources": [
      {
        "url": "https://support.apple.com/en-ie/111996",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specifications.",
    "variant": "Plus",
    "conflicts": []
  },
  {
    "id": "google-pixel-2",
    "manufacturer": "google",
    "name": "Google Pixel 2",
    "releaseYear": 2017,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 835",
    "gpu": "Adreno 540",
    "displayInches": 5,
    "resolution": "1920x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 2700,
    "osAtLaunch": "Android 8.0",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware table; typical battery capacity.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "google-pixel-2-xl",
    "manufacturer": "google",
    "name": "Google Pixel 2 XL",
    "releaseYear": 2017,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 835",
    "gpu": "Adreno 540",
    "displayInches": 6,
    "resolution": "2880x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3520,
    "osAtLaunch": "Android 8.0",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware table; typical battery capacity.",
    "variant": "XL",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s9",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S9",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "Samsung Exynos 9810",
    "gpu": "Mali-G72 MP18",
    "displayInches": 5.8,
    "resolution": "2960x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 8, Samsung Experience",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/media-assets/galaxy_s9?tab=specs",
        "type": "official",
        "fields": [
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional variant; chipset differs in some markets.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s8",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S8",
    "releaseYear": 2017,
    "category": "legacy",
    "processor": "Samsung Exynos 8895",
    "gpu": "Mali-G71 MP20",
    "displayInches": 5.8,
    "resolution": "2960x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 7.0",
    "sources": [
      {
        "url": "https://news.samsung.com/us/galaxy-s8-galaxy-s8-unlocked-samsung-pre-orders-begin-u-s/",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional variant; processor differs by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-6a",
    "manufacturer": "redmi",
    "name": "Redmi 6A",
    "releaseYear": 2018,
    "category": "legacy",
    "processor": "MediaTek Helio A22",
    "gpu": "PowerVR GE8320",
    "displayInches": 5.45,
    "resolution": "1440x720",
    "refreshHz": 60,
    "ramGb": [
      2
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 8.1, MIUI 9",
    "sources": [
      {
        "url": "https://www.mi.com/uk/redmi-6a/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/UK model; 2GB+16GB configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-note-6-pro",
    "manufacturer": "redmi",
    "name": "Redmi Note 6 Pro",
    "releaseYear": 2018,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 636",
    "gpu": "Adreno 509",
    "displayInches": 6.26,
    "resolution": "2280x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 8.1, MIUI 10",
    "sources": [
      {
        "url": "https://www.mi.com/in/redmi-note-6-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "India/global model; RAM variants vary by market.",
    "variant": "Pro",
    "conflicts": []
  }
,

  {
    "id": "apple-iphone-se-1",
    "manufacturer": "apple",
    "name": "Apple iPhone SE (1st generation)",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Apple A9",
    "gpu": null,
    "displayInches": 4,
    "resolution": "1136x640",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 9.3",
    "sources": [
      {
        "url": "https://support.apple.com/en-gb/112005",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specifications.",
    "variant": "1st generation",
    "conflicts": []
  },
  {
    "id": "apple-iphone-5s",
    "manufacturer": "apple",
    "name": "Apple iPhone 5s",
    "releaseYear": 2013,
    "category": "legacy",
    "processor": "Apple A7",
    "gpu": null,
    "displayInches": 4,
    "resolution": "1136x640",
    "refreshHz": 60,
    "ramGb": null,
    "batteryMah": null,
    "osAtLaunch": "iOS 7",
    "sources": [
      {
        "url": "https://support.apple.com/en-us/111973",
        "type": "official",
        "fields": [
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Apple does not publish RAM or battery capacity in the technical specifications.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s7",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S7",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Samsung Exynos 8890",
    "gpu": "Mali-T880 MP12",
    "displayInches": 5.1,
    "resolution": "2560x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 6.0",
    "sources": [
      {
        "url": "https://api.samsungmobilepress.com/press-releases/samsung-unveils-next-generation-smartphones-at-the-core-of-its-connected-galaxy-experience",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional configuration; chipset variants may differ by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s7-edge",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S7 edge",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Samsung Exynos 8890",
    "gpu": "Mali-T880 MP12",
    "displayInches": 5.5,
    "resolution": "2560x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3600,
    "osAtLaunch": "Android 6.0",
    "sources": [
      {
        "url": "https://api.samsungmobilepress.com/press-releases/samsung-unveils-next-generation-smartphones-at-the-core-of-its-connected-galaxy-experience",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Exynos regional configuration; chipset variants may differ by market.",
    "variant": "edge",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s6",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S6",
    "releaseYear": 2015,
    "category": "legacy",
    "processor": "Samsung Exynos 7420",
    "gpu": "Mali-T760 MP8",
    "displayInches": 5.1,
    "resolution": "2560x1440",
    "refreshHz": 60,
    "ramGb": [
      3
    ],
    "batteryMah": 2550,
    "osAtLaunch": "Android 5.0",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/articles/beautifully-crafted-from-metal-and-glass-samsung-galaxy-s6-and-galaxy-s6-edge-define-whats-next-in-mobility",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Samsung launch specification; 3GB RAM and 2550mAh are model-family specifications.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-s6-edge",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy S6 edge",
    "releaseYear": 2015,
    "category": "legacy",
    "processor": "Samsung Exynos 7420",
    "gpu": "Mali-T760 MP8",
    "displayInches": 5.1,
    "resolution": "2560x1440",
    "refreshHz": 60,
    "ramGb": [
      3
    ],
    "batteryMah": 2600,
    "osAtLaunch": "Android 5.0",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/articles/beautifully-crafted-from-metal-and-glass-samsung-galaxy-s6-and-galaxy-s6-edge-define-whats-next-in-mobility",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Samsung launch specification; edge model has a separate battery capacity from standard S6.",
    "variant": "edge",
    "conflicts": []
  },
  {
    "id": "motorola-moto-g7",
    "manufacturer": "motorola",
    "name": "Motorola Moto G7",
    "releaseYear": 2019,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 632",
    "gpu": "Adreno 506",
    "displayInches": 6.2,
    "resolution": null,
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 9",
    "sources": [
      {
        "url": "https://en-gb.support.motorola.com/app/answers/detail/a_id/143891/~/moto-g7-specifications",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Motorola official support specification confirms Full HD+ display; pixel resolution left unknown in this record.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-5",
    "manufacturer": "redmi",
    "name": "Redmi 5",
    "releaseYear": 2017,
    "category": "budget",
    "processor": "Qualcomm Snapdragon 450",
    "gpu": "Adreno 506",
    "displayInches": 5.7,
    "resolution": "1440x720",
    "refreshHz": 60,
    "ramGb": [
      2,
      3
    ],
    "batteryMah": 3300,
    "osAtLaunch": "Android 7.1, MIUI 9",
    "sources": [
      {
        "url": "https://www.mi.com/fr/redmi-5/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/France model; memory configurations vary by market.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "redmi-5-plus",
    "manufacturer": "redmi",
    "name": "Redmi 5 Plus",
    "releaseYear": 2017,
    "category": "midrange",
    "processor": "Qualcomm Snapdragon 625",
    "gpu": "Adreno 506",
    "displayInches": 5.99,
    "resolution": "2160x1080",
    "refreshHz": 60,
    "ramGb": [
      3,
      4
    ],
    "batteryMah": 4000,
    "osAtLaunch": "Android 7.1, MIUI 9",
    "sources": [
      {
        "url": "https://www.mi.co.id/id/redmi-5-plus/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global/Indonesia model; RAM variants vary by market.",
    "variant": "Plus",
    "conflicts": []
  }
,

  {
    "id": "google-pixel",
    "manufacturer": "google",
    "name": "Google Pixel (1st generation)",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 821",
    "gpu": "Adreno 530",
    "displayInches": 5,
    "resolution": "1920x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 2770,
    "osAtLaunch": "Android 7.1",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-419Open",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware table; typical battery capacity.",
    "variant": "1st generation",
    "conflicts": []
  },
  {
    "id": "google-pixel-xl",
    "manufacturer": "google",
    "name": "Google Pixel XL",
    "releaseYear": 2016,
    "category": "legacy",
    "processor": "Qualcomm Snapdragon 821",
    "gpu": "Adreno 530",
    "displayInches": 5.5,
    "resolution": "2560x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3450,
    "osAtLaunch": "Android 7.1",
    "sources": [
      {
        "url": "https://support.google.com/pixelphone/answer/16043605?hl=en-419Open",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "ramGb",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Google official Pixel hardware table; typical battery capacity.",
    "variant": "XL",
    "conflicts": []
  },
  {
    "id": "oneplus-6t",
    "manufacturer": "oneplus",
    "name": "OnePlus 6T",
    "releaseYear": 2018,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 845",
    "gpu": "Adreno 630",
    "displayInches": 6.41,
    "resolution": "2340x1080",
    "refreshHz": 60,
    "ramGb": [
      6,
      8,
      10
    ],
    "batteryMah": 3700,
    "osAtLaunch": "Android 9, OxygenOS",
    "sources": [
      {
        "url": "https://www.oneplus.com/global/6t/specs",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Global model; McLaren edition has a 10GB RAM configuration.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a8-2018",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A8 (2018)",
    "releaseYear": 2018,
    "category": "midrange",
    "processor": "Samsung Exynos 7885",
    "gpu": "Mali-G71 MP2",
    "displayInches": 5.6,
    "resolution": "2220x1080",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3000,
    "osAtLaunch": "Android 7.1.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/articles/samsung-introduces-the-galaxy-a8-and-a8-with-dual-front-camera-large-infinity-display-and-added-everyday-features",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "2018 global model.",
    "variant": "A8",
    "conflicts": []
  },
  {
    "id": "samsung-galaxy-a8-plus-2018",
    "manufacturer": "samsung",
    "name": "Samsung Galaxy A8+ (2018)",
    "releaseYear": 2018,
    "category": "midrange",
    "processor": "Samsung Exynos 7885",
    "gpu": "Mali-G71 MP2",
    "displayInches": 6,
    "resolution": "2220x1080",
    "refreshHz": 60,
    "ramGb": [
      4,
      6
    ],
    "batteryMah": 3500,
    "osAtLaunch": "Android 7.1.1",
    "sources": [
      {
        "url": "https://www.samsungmobilepress.com/articles/samsung-introduces-the-galaxy-a8-and-a8-with-dual-front-camera-large-infinity-display-and-added-everyday-features",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "2018 global model; 4GB and 6GB RAM variants.",
    "variant": "A8+",
    "conflicts": []
  },
  {
    "id": "sony-xperia-xz3",
    "manufacturer": "sony",
    "name": "Sony Xperia XZ3",
    "releaseYear": 2018,
    "category": "flagship",
    "processor": "Qualcomm Snapdragon 845",
    "gpu": "Adreno 630",
    "displayInches": 6,
    "resolution": "2880x1440",
    "refreshHz": 60,
    "ramGb": [
      4
    ],
    "batteryMah": 3330,
    "osAtLaunch": "Android 9",
    "sources": [
      {
        "url": "https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/xperia-xz3/specifications",
        "type": "official",
        "fields": [
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch",
          "processor"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Sony official support specification.",
    "variant": null,
    "conflicts": []
  },
  {
    "id": "huawei-mate-20-pro",
    "manufacturer": "huawei",
    "name": "HUAWEI Mate 20 Pro",
    "releaseYear": 2018,
    "category": "flagship",
    "processor": "Huawei Kirin 980",
    "gpu": "Mali-G76 MP10",
    "displayInches": 6.39,
    "resolution": "3120x1440",
    "refreshHz": 60,
    "ramGb": [
      6,
      8
    ],
    "batteryMah": 4200,
    "osAtLaunch": "Android 9, EMUI 9.0",
    "sources": [
      {
        "url": "https://consumer.huawei.com/jp/phones/mate20-pro/specs/",
        "type": "official",
        "fields": [
          "processor",
          "gpu",
          "displayInches",
          "resolution",
          "ramGb",
          "batteryMah",
          "osAtLaunch"
        ],
        "accessed": "2027-01-01"
      }
    ],
    "notes": "Huawei official Japan specification; RAM configurations differ by region.",
    "variant": "Pro",
    "conflicts": []
  }

];
