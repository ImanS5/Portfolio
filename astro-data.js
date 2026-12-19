/*
 * Astrophotography archive data
 *
 * To add a new capture:
 * 1. Copy one capture object from an existing target.
 * 2. Change date, image, alt and equipment fields.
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
        date: "2024-08",
        image: "./assets/astro-andromeda.jpg",
        alt: "Andromeda Galaxy processed by Iman Jasni",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Details pending",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "A current archive entry. Exact telescope, camera, mount and exposure details will be added when confirmed."
      }
    ]
  },
  {
    target: "Orion Nebula",
    catalog: "M42",
    captures: [
      {
        date: "2024-08",
        image: "./assets/astro-orion.jpg",
        alt: "Orion Nebula processed by Iman Jasni",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Details pending",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "Sequator / SIRIL",
        notes: "A current archive entry. This target can later be expanded with older or newer imaging systems."
      }
    ]
  },
  {
    target: "Dumbbell Nebula",
    catalog: "M27",
    captures: [
      {
        date: "2023",
        image: "./assets/astro-dumbbell.jpg",
        alt: "Dumbbell Nebula processed by Iman Jasni",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Details pending",
        mount: "Details pending",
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
        date: "2024-08",
        image: "./assets/astro-milky-way.jpg",
        alt: "Milky Way processed by Iman Jasni",
        system: "Details pending",
        telescope: "Details pending",
        camera: "Details pending",
        mount: "Details pending",
        exposure: "Details pending",
        processing: "DSS / SIRIL",
        notes: "A wide-field archive entry. Exact lens, camera and capture settings are pending confirmation."
      }
    ]
  }
];
