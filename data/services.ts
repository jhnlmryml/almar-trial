export type Service = {
  id: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    aspectRatio: string;
    position: string;
  };
};

export const services = [
  {
    id: "septic-repair",
    title: "Septic Repair",
    description:
      "From a damaged tank to a system that isn't working as it should, get help understanding the problem and the repair it needs.",
    image: {
      src: "/images/septic-repair-work.webp",
      alt: "Crew working on a septic tank structure at a job site",
      aspectRatio: "4 / 3",
      position: "52% 50%",
    },
  },
  {
    id: "new-septic-systems",
    title: "New Septic Systems",
    description:
      "Planning a new build or replacing an old system? Talk through the right installation approach for your property.",
    image: {
      src: "/images/new-septic-system-installation.webp",
      alt: "Technicians installing a septic system in an excavated site",
      aspectRatio: "4 / 3",
      position: "50% 50%",
    },
  },
  {
    id: "drain-fields",
    title: "Drain Fields",
    description:
      "A drain field is essential to how your septic system handles water. Get help with field installation and repair concerns.",
    image: {
      src: "/images/septic-drain-field-installation.webp",
      alt: "Drain field pipes laid out in gravel beside a home",
      aspectRatio: "4 / 3",
      position: "50% 56%",
    },
  },
  {
    id: "aerobic-systems",
    title: "Aerobic Systems",
    description:
      "Aerobic systems rely on air and treatment components working together. Call about installation, service, or a system concern.",
    image: {
      src: "/images/septic-aeration-pipe.webp",
      alt: "Aeration pipe connected to a septic tank system",
      aspectRatio: "4 / 3",
      position: "38% 50%",
    },
  },
  {
    id: "pumps-lift-stations",
    title: "Pumps & Lift Stations",
    description:
      "When wastewater needs a lift, dependable pumping equipment matters. Get help with pumps, lift stations, and related parts.",
    image: {
      src: "/images/residential-grinder-pump.webp",
      alt: "Grinder pump and float controls inside a residential wastewater lift station tank",
      aspectRatio: "4 / 3",
      position: "50% 48%",
    },
  },
  {
    id: "risers-lids",
    title: "Risers & Lids",
    description:
      "Make tank access easier to locate and maintain with properly fitted risers and secure lids for your system.",
    image: {
      src: "/images/septic-tank-lid.webp",
      alt: "Round concrete septic tank access lid above ground",
      aspectRatio: "4 / 3",
      position: "38% 50%",
    },
  },
] as const satisfies readonly Service[];
