import { indexableLocationPages } from "@/data/location-pages";
import { outstationGuides } from "@/data/outstation-guides";

// Starting points for directions only. Radiance has a single clinic in Nayapalli.
export const startingTowns = Array.from(
  new Set([
    ...outstationGuides.map((guide) => guide.town),
    ...indexableLocationPages.map((page) => page.city),
    "Angul",
    "Balangir",
    "Balasore",
    "Bargarh",
    "Bhadrak",
    "Bhawanipatna",
    "Boudh",
    "Deogarh",
    "Dhenkanal",
    "Jajpur",
    "Jeypore",
    "Jharsuguda",
    "Kendrapara",
    "Kendujhar",
    "Koraput",
    "Malkangiri",
    "Nabarangpur",
    "Nuapada",
    "Paralakhemundi",
    "Phulbani",
    "Rayagada",
    "Subarnapur",
    "Sundargarh",
    "Talcher",
    "Sonepur",
    "Bhubaneswar",
  ]),
).sort();
