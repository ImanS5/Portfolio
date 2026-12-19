/*
 * Astrophotography archive data
 *
 * To add a new capture:
 * 1. Copy one capture object from an existing target.
 * 2. Change date, image, alt, iteration and equipment fields.
 * 3. Paste it into the target's captures array.
 *
 * Use YYYY-MM for a known month, YYYY for year-only, or YYYY-MM-DD for a full date.
 * Keep "Details pending" until the exact equipment is confirmed.
 */

window.ASTRO_ARCHIVE = [
  {
    target: "Andromeda Galaxy",
    catalog: "M31",
    captures: [
      {
        date: "2023-10-16",
        image: "./assets/astro-andromeda-2023.jpg",
        alt: "Andromeda Galaxy processed by Iman Jasni",
        iteration: "01",
        system: "Details pending",
        telescope: "Details pending",
        camera: "ZWO ASI 533 MC Pro",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "An early Andromeda capture. Exact equipment and exposure details are pending confirmation."
      },
      {
        date: "2024-08-17",
        image: "./assets/astro-andromeda-2024.jpg",
        alt: "Andromeda Galaxy processed by Iman Jasni",
        iteration: "01",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Sony A6100",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "Platt-fields capture. Exact telescope, camera, mount and exposure details will be added when confirmed."
      },
      {
        date: "2026-11-13",
        image: "./assets/astro-andromeda-2026.jpg",
        alt: "Three-hour Andromeda Galaxy capture processed by Iman Jasni",
        iteration: "02",
        system: "Details pending",
        telescope: "Mamiya 645 300 mm f4.5",
        camera: "Fujifilm GFX 50S",
        mount: "Details pending",
        exposure: "3-hour session · details pending",
        processing: "DSS / SIRIL",
        notes: "A later three-hour capture. This entry is intended to be compared with the earlier Andromeda systems."
      }
    ]
  },
  {
    target: "Orion Nebula",
    catalog: "M42",
    captures: [
      {
        date: "2024-01-26",
        image: "./assets/astro-orion-2024-zeiss.jpg",
        alt: "Orion Nebula captured with a Zeiss 70 mm system",
        iteration: "01",
        system: "Zeiss 70 mm",
        telescope: "Sony SEL 16-70 mm f4 ",
        camera: "Sony A6100",
        mount: "OG Star tracker",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "A 70 mm Zeiss-system capture. Camera, mount and exposure details are pending confirmation."
      },
      {
        date: "2026-01-03",
        image: "./assets/astro-orion-2026-jan-03.jpg",
        alt: "Orion Nebula processed by Iman Jasni",
        iteration: "01",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Sony A6100",
        mount: "OG Star tracker",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "Wide-field Orion capture from January 2026."
      },
      {
        date: "2026-01-11",
        image: "./assets/astro-orion-2026-jan-11.jpg",
        alt: "Orion Nebula processed by Iman Jasni",
        iteration: "02",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Details pending",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "A later January 2026 Orion capture, retained as a separate system/processing iteration."
      }
    ]
  },
  {
    target: "Dumbbell Nebula",
    catalog: "M27",
    captures: [
      {
        date: "2023-09-05",
        image: "./assets/astro-dumbbell-2023.jpg",
        alt: "Dumbbell Nebula processed by Iman Jasni",
        iteration: "02",
        system: "Details pending",
        telescope: "Celestron C8 EdgeHD 203 mm f10",
        camera: "Zwo ASI 533 MC Pro",
        mount: "HEQ5 Pro",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "An earlier image in the archive. Exact equipment details are pending confirmation."
      }
    ]
  },
  {
    target: "Milky Way",
    catalog: "Wide-field",
    captures: [
      {
        date: "2024-06-23",
        image: "./assets/astro-milky-way-2024.jpg",
        alt: "Milky Way processed by Iman Jasni",
        iteration: "02",
        system: "Details pending",
        telescope: "ZY Optics Mitakon 85 mm f1.7",
        camera: "Fujifilm GFX 50S",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "A wide-field archive entry. Exact lens, camera and capture settings are pending confirmation."
      }
    ]
  }
];
