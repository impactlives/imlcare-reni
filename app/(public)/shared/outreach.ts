import { Pill, ShieldPlus, Stethoscope } from "lucide-react";

export const outreachReach = "500+";

export const outreachSummary =
  "In our Impact Lives outreaches, we have reached over 500 people with free check-ups, health coverage, medication and glasses.";

export const outreachProvisions = [
  { title: "Check-ups", icon: Stethoscope },
  { title: "Health Education", icon: ShieldPlus },
  { title: "Medication", icon: Pill },
  // { title: "Glasses", icon: Glasses },
];

export type OutreachPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const outreachPhotos: OutreachPhoto[] = [
  {
    src: "/outreachhomepage.jpeg",
    alt: "Impact Lives volunteers carrying out tests for community members at the outreach laboratory tent",
    caption: "Free laboratory tests",
    width: 1080,
    height: 607,
  },
  {
    src: "/IMG_7525.JPG.jpeg",
    alt: "Impact Lives volunteers in red shirts and gloves running rapid tests for community members under a purple canopy",
    caption: "Free laboratory tests",
    width: 1600,
    height: 900,
  },
  {
    src: "/IMG_7356.jpg",
    alt: "A volunteer in a purple Impact Lives shirt preparing medication for an elderly woman at the outreach table",
    caption: "Free medication",
    width: 1500,
    height: 2000,
  },
  {
    src: "/IMG_7526.JPG.jpeg",
    alt: "An elderly woman in a patterned head wrap having her blood pressure checked",
    caption: "Blood pressure checks",
    width: 1600,
    height: 900,
  },
  {
    src: "/IMG_7523.JPG.jpeg",
    alt: "A volunteer in a red Impact Lives shirt recording a blood pressure reading, with the pharmacy stand behind her",
    caption: "Health screenings",
    width: 3024,
    height: 4032,
  },
  {
    src: "/IMG_7528.JPG.jpeg",
    alt: "A volunteer explaining medication to a community member across a table of medicine boxes",
    caption: "Free medication",
    width: 1600,
    height: 900,
  },
  {
    src: "/IMG_7363.jpg",
    alt: "Impact Lives volunteers in purple shirts running tests and checks at a busy outreach table",
    caption: "Free laboratory tests",
    width: 1500,
    height: 2000,
  },
  {
    src: "/IMG_7524.JPG.jpeg",
    alt: "Community members smiling and gathering under the outreach canopy",
    caption: "Our community",
    width: 1600,
    height: 900,
  },
  {
    src: "/IMG_7354.jpg",
    alt: "A volunteer in gloves sorting medication and test kits at the outreach table",
    caption: "Free medication",
    width: 1500,
    height: 2000,
  },
  {
    src: "/IMG_7529.JPG.jpeg",
    alt: "A masked volunteer in a red Impact Lives shirt carrying out a finger-prick test",
    caption: "Free laboratory tests",
    width: 1600,
    height: 900,
  },
  {
    src: "/IMG_7355.jpg",
    alt: "Volunteers checking a community member's blood sugar at a table of medicines and test kits",
    caption: "Health screenings",
    width: 1500,
    height: 2000,
  },
  {
    src: "/reni1.jpeg",
    alt: "Impact Lives volunteers carrying out tests for community members at the outreach laboratory tent",
    caption: "Free laboratory tests",
    width: 810,
    height: 1080,
  },
  {
    src: "/reni2.jpeg",
    alt: "A volunteer explaining medication to an elderly woman at the outreach pharmacy table",
    caption: "Free medication",
    width: 810,
    height: 1080,
  },
  {
    src: "/reni3.jpeg",
    alt: "Volunteers speaking with community members at the eye-check table, with an eye chart in front",
    caption: "Eye checks and glasses",
    width: 810,
    height: 1080,
  },
  {
    src: "/reni4.jpeg",
    alt: "Volunteers in gloves carrying out health screenings for community members under a canopy",
    caption: "Health screenings",
    width: 810,
    height: 1080,
  },
];
