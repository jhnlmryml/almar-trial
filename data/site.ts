export const phoneDisplay = "(555) 010-0123";
export const phoneHref = "tel:+15550100123";

export type ServiceAreaLocation = {
  id: string;
  name: string;
  coordinates: readonly [latitude: number, longitude: number];
  isBase?: boolean;
};

type ServiceAreaGroup = {
  county: string;
  locations: readonly ServiceAreaLocation[];
};

export const serviceAreaGroups: readonly ServiceAreaGroup[] = [
  {
    county: "Darlington County",
    locations: [
      {
        id: "darlington",
        name: "Darlington, SC",
        coordinates: [34.3028537, -79.8710831],
        isBase: true,
      },
      {
        id: "dovesville",
        name: "Dovesville, SC",
        coordinates: [34.4023774, -79.8950643],
      },
      {
        id: "hartsville",
        name: "Hartsville, SC",
        coordinates: [34.3740431, -80.0734005],
      },
      {
        id: "lamar",
        name: "Lamar, SC",
        coordinates: [34.1690224, -80.0625149],
      },
      {
        id: "society-hill",
        name: "Society Hill, SC",
        coordinates: [34.5126567, -79.8508976],
      },
    ],
  },
  {
    county: "Florence County",
    locations: [
      {
        id: "florence",
        name: "Florence, SC",
        coordinates: [34.1984435, -79.7671658],
      },
      {
        id: "timmonsville",
        name: "Timmonsville, SC",
        coordinates: [34.1348782, -79.9397885],
      },
      {
        id: "quinby",
        name: "Quinby, SC",
        coordinates: [34.2365434, -79.7345054],
      },
      {
        id: "effingham",
        name: "Effingham, SC",
        coordinates: [34.0579372, -79.7531209],
      },
    ],
  },
  {
    county: "Lee County",
    locations: [
      {
        id: "bishopville",
        name: "Bishopville, SC",
        coordinates: [34.2182107, -80.2484056],
      },
    ],
  },
];

export const serviceAreaLocations: readonly ServiceAreaLocation[] =
  serviceAreaGroups.flatMap(({ locations }) => [...locations]);

export const serviceAreaSelectionEvent = "cs-service-area-select";

export const serviceAreaMap = {
  center: [34.3028537, -79.8710831] as const,
  openMapUrl:
    "https://www.openstreetmap.org/?mlat=34.3028537&mlon=-79.8710831#map=9/34.3028537/-79.8710831",
} as const;

type NavigationItem = {
  label: string;
  href: string;
  menu?: "services" | "areas";
};

export const navigation: readonly NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services", menu: "services" },
  { label: "Service Areas", href: "#service-areas", menu: "areas" },
  { label: "Contact", href: "#contact" },
];
