// The clinic's printed service list. A link is optional when there is no matching guide.
type ServiceGroup = {
  id: string;
  title: string;
  services: [label: string, guide?: string][];
};

export const clinicServices: ServiceGroup[] = [
  {
    id: "hair-treatments",
    title: "Hair treatments",
    services: [
      ["Hair loss control", "/hair-loss-clinic-bhubaneswar"],
      ["Hair transplant surgery (FUE and FUT)", "/hair-transplant-bhubaneswar"],
      ["Beard transplant", "/beard-moustache-transplant-bhubaneswar"],
      ["Eyebrow transplant"],
      ["Scalp micropigmentation"],
      [
        "PRP and GFC for hair loss",
        "/treatments/hair-restoration/prp-gfc-scalp-therapy",
      ],
      ["Hair mesotherapy"],
      ["Natural hair systems", "/non-surgical-hair-replacement-bhubaneswar"],
    ],
  },
  {
    id: "skin-laser-treatments",
    title: "Skin laser treatments",
    services: [
      ["Laser hair removal", "/laser-hair-removal-bhubaneswar"],
      ["Laser for acne", "/acne-treatment-bhubaneswar"],
      ["Acne scar treatment", "/acne-scar-treatment-bhubaneswar"],
      ["Pigmentation removal", "/pigmentation-treatment-bhubaneswar"],
      ["Mole removal", "/concerns/other-skin-concerns/moles-and-warts"],
      ["Wart removal", "/wart-removal-bhubaneswar"],
      ["Birthmark removal"],
      ["Tattoo removal", "/tattoo-removal-bhubaneswar"],
      [
        "Under-eye dark circles",
        "/concerns/pigmentation/under-eye-dark-circles",
      ],
      ["Dark lip treatment", "/concerns/pigmentation/lip-pigmentation"],
    ],
  },
  {
    id: "rejuvenation",
    title: "Anti-ageing and rejuvenation",
    services: [
      ["Skin polishing"],
      ["Anti-wrinkle treatment", "/concerns/skin-texture/fine-lines"],
      ["Botox", "/botox-treatment-bhubaneswar"],
      ["Dermal fillers", "/dermal-fillers-bhubaneswar"],
      ["Photorejuvenation"],
      ["Chemical peels"],
      ["Korean glass skin"],
      ["Thread lifts"],
      ["Hydrafacial"],
      ["Gluta C shots"],
      ["4D photofacial"],
      ["Stretch mark treatment", "/concerns/scars-stretch-marks/stretch-marks"],
      ["Skin boosters"],
      ["Exosomes"],
    ],
  },
  {
    id: "aesthetic-gynaecology",
    title: "Aesthetic gynaecology",
    services: [["Vaginal tightening"], ["Vulvar lightening"]],
  },
  {
    id: "permanent-makeup",
    title: "Permanent makeup (PMU)",
    services: [
      ["Microblading"],
      ["Ombré powder eyebrows"],
      ["Lip blushing"],
      ["Scalp micropigmentation"],
    ],
  },
];
