// Radiance letterhead supplied by the clinic on 25 December 2026.
export const clinicSessions = [
  {
    opens: "11:00",
    closes: "14:00",
    label: "11 am – 2 pm",
    odia: "ଦିନ ୧୧ଟାରୁ ୨ଟା",
  },
  {
    opens: "17:00",
    closes: "20:00",
    label: "5 pm – 8 pm",
    odia: "ସନ୍ଧ୍ୟା ୫ଟାରୁ ୮ଟା",
  },
];
export const clinicHours = `Sunday to Friday, ${clinicSessions.map((session) => session.label).join(" and ")}. Closed on Saturday.`;

export const openingHoursSpecification = clinicSessions.map(
  ({ opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ].map((day) => `https://schema.org/${day}`),
    opens,
    closes,
  }),
);
