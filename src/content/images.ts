/**
 * Every photograph used on the website.
 * To replace an image, drop a new file into src/assets and change the import below,
 * or overwrite the existing file keeping the same name. Update the alt text to match.
 */
import heroCampus from "@/assets/hero-campus.jpg";
import providerCollaboration from "@/assets/provider-collaboration.jpg";
import dentalClinic from "@/assets/dental-clinic.jpg";
import patientCare from "@/assets/patient-care.jpg";

export const images = {
  hero: {
    src: heroCampus,
    alt: "Healthcare professionals in conversation while walking through a modern healthcare campus at dusk",
    width: 1122,
    height: 1402,
  },
  providers: {
    src: providerCollaboration,
    alt: "Three healthcare professionals reviewing a case together in a bright consultation room",
    width: 1122,
    height: 1402,
  },
  dental: {
    src: dentalClinic,
    alt: "Interior of a contemporary dental treatment room with a city view",
    width: 1536,
    height: 1024,
  },
  patients: {
    src: patientCare,
    alt: "A patient speaking with a care coordinator at a modern hospital reception desk",
    width: 1536,
    height: 1024,
  },
};
