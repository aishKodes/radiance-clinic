import { radianceEditorialTeam, satyarthPrakash } from "@/data/doctor";
import { radianceMedia } from "@/data/real-media";
import type { Article } from "@/types/cms";

export const patientGuidanceReleaseDate = "2026-12-06";
export const recurringSkinGuideSlug = "recurring-dry-itchy-inflamed-skin";
export const recurringSkinGuidePath = `/knowledge/${recurringSkinGuideSlug}`;

type ApprovedGuidance = { sourceFile: string; heading: string; paragraphs: string[] };

// Keep these editorial additions separate from the original articles and their bylines.
export const approvedPatientGuidance: Readonly<Partial<Record<string, ApprovedGuidance>>> = {
  "/knowledge/when-hair-transplant-may-not-be-right": {
    sourceFile: "Hair Transplant.pdf",
    heading: "Is the late 20s or early 30s the right time?",
    paragraphs: [
      "There is no birthday at which a transplant becomes the right choice. A 27-year-old whose temples and crown have thinned noticeably in the past year and a 32-year-old whose pattern has changed little may need different plans. The pace of loss, the cause and the donor reserve matter more than the ages in these examples. Trying a treatment without seeing the improvement you hoped for is not, by itself, a reason to move to surgery.",
      "Ask what the hairline would look like if the hair immediately behind it continued to thin. Would it be better to address the active loss, focus on a smaller area or wait and reassess? The [hair transplant consultation checklist](/knowledge/hair-transplant-consultation-checklist) can help you take those questions to your appointment. See the [American Academy of Dermatology's guide to transplant candidacy](https://www.aad.org/public/diseases/hair-loss/treatment/transplant).",
    ],
  },
  "/knowledge/bhubaneswar-water-hair-fall-hard-water": {
    sourceFile: "Hairfall1.pdf",
    heading: "If the change started after moving to Bhubaneswar",
    paragraphs: [
      "Write down the move-in month, the first week you remember noticing a change, and what else changed around then. A new wash routine, a recent fever and the stress of moving can overlap. If you had already noticed a wider part or finer hair in older photographs, include that date too. The move is a useful point on the timeline, but it does not establish the cause.",
      "Give two separate observations at your [hair and scalp assessment](/hair-loss-clinic-bhubaneswar): whether the hair feels rough or breaks along its length, and whether you have noticed more shedding or less density at the scalp. One can occur without the other. If you are coming back into the city for your visit, [check the route to the Nayapalli clinic](/locations#nearby-towns) before confirming your appointment.",
    ],
  },
  "/doctor-answers/why-acne-keeps-returning": {
    sourceFile: "Pimples Article.pdf",
    heading: "What to bring when breakouts return",
    paragraphs: [
      "Before the visit, write down what you used, for how long, and what made you stop. Irritation, cost and difficulty keeping up with a routine are worth mentioning. If a previous plan helped with tender pimples but the flat marks stayed, describe those as two separate observations rather than deciding that nothing worked.",
      "At an [acne consultation](/acne-treatment-bhubaneswar), ask which part of the plan is for current breakouts, when it should be reviewed and what to do if irritation makes it hard to continue. The [American Academy of Dermatology acne guideline](https://pubmed.ncbi.nlm.nih.gov/38300170/) covers how clinicians choose between treatment options.",
    ],
  },
  "/knowledge/dandruff-frizzy-oily-hair": {
    sourceFile: "Dandruff Article.pdf",
    heading: "How to describe a flare that returns after shampooing",
    paragraphs: [
      "Instead of bringing a list of shampoo brands alone, note which one you last used, how often, how long it helped and what came back first. Mention whether the flaking is confined to the scalp or whether you also notice scale around the eyebrows or ears. Report any separate change in hair density rather than assuming it is part of the flaking.",
      "This is useful at a [dandruff or scalp assessment](/concerns/hair-loss-scalp/dandruff), especially if different products have only helped for a short time. The [American Academy of Dermatology's dandruff guidance](https://www.aad.org/public/everyday-care/hair-scalp-care/scalp/treat-dandruff) explains why persistent symptoms may need assessment for other scalp conditions.",
    ],
  },
  "/knowledge/tiny-facial-bumps-blackheads": {
    sourceFile: "Oily Skin Article .pdf",
    heading: "What to record when oiliness and bumps happen together",
    paragraphs: [
      "Notice whether your main concern is midday shine, fixed bumps that you can feel, or stinging after you wash. Keep track of where each happens. For example, a shiny nose and itchy bumps near a hair-product application area are different observations even if both appeared in the same week.",
      "Bring the labels of products used on the face or hairline and note the order in which you introduced them. Changing several products at once can make it harder to tell which agreed change helped. Read more about [why oily skin can also feel tight or uncomfortable](/doctor-answers/can-skin-be-oily-and-dehydrated).",
    ],
  },
  "/knowledge/receding-hairline-early-thinning": {
    sourceFile: "Receding Hairline.pdf",
    heading: "Bring photographs that show how the temples changed",
    paragraphs: [
      "An older photograph with the fringe brushed back can be more useful than a folder of new close-ups. If you want to keep a record going forward, take a front view and one of each temple in similar lighting, with dry hair and the same parting. Note the dates and whether you see a similar change on both sides. Photographs support the assessment but cannot identify the cause by themselves.",
      "If one area changes quickly or you notice a separate patch or scalp irritation, mention that when booking. There is no need to wait to build a collection of comparison photographs before [having a changing hairline assessed](/concerns/hair-loss-scalp/receding-hairline).",
    ],
  },
  "/knowledge/why-tanning-despite-sunscreen-bhubaneswar": {
    sourceFile: "Dark Spots and Tanning Article .pdf",
    heading: "Did the mark follow sun exposure, a spot or irritation?",
    paragraphs: [
      "Think back to the first change in each area. General darkening after outdoor time is a different clue from a single mark left where a pimple or rash healed. If you noticed stinging or peeling after a new product, write down whether that happened before the skin darkened. A sunscreen label alone will not explain every pattern.",
      "At a [pigmentation assessment](/pigmentation-treatment-bhubaneswar), bring the products used and, if available, an older photograph that shows the location of the first mark. The [American Academy of Dermatology's melasma self-care guidance](https://www.aad.org/public/diseases/a-z/melasma-self-care) explains why reducing irritation and protecting against light both matter for people with melasma.",
    ],
  },
  "/knowledge/hair-loss-causes-and-assessment": {
    sourceFile: "Hairloss Article.pdf",
    heading: "Four questions to ask once the scalp has been examined",
    paragraphs: [
      "Ask what the leading explanation is, what remains uncertain, what the first step is meant to change, and how you will know whether it is helping. For example, it can matter whether the first aim is to settle scalp inflammation, see whether shedding eases or monitor progressive thinning. The follow-up may not measure all three in the same way.",
      "If the [hair and scalp assessment](/hair-loss-clinic-bhubaneswar) leads to a recommendation for tests or treatment, ask what the result would change and what can be deferred if necessary. Before leaving, make a note of the next review and what should prompt an earlier call. The [American Academy of Dermatology's guide to diagnosing hair loss](https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat) describes why the work-up varies by cause.",
    ],
  },
  "/doctor-answers/why-melasma-returns": {
    sourceFile: "Pigmentation Article.pdf",
    heading: "Before repeating a treatment for returning pigment",
    paragraphs: [
      "Note whether the same patches gradually reappeared or whether new marks followed irritation, acne or a procedure. They can coexist, and a dark mark left after inflammation is not automatically a return of melasma. Take the names of previous creams and treatments, and note any burning or peeling you experienced.",
      "Ask whether the [pigmentation plan](/pigmentation-treatment-bhubaneswar) needs to change before repeating a peel or laser. In addition to what might lighten the visible patches, ask what maintenance would involve and which reactions should lead you to stop and call. See the [American Academy of Dermatology's melasma diagnosis and treatment guide](https://www.aad.org/public/diseases/a-z/melasma-treatment).",
    ],
  },
  "/concerns/hair-loss-scalp/sudden-hair-shedding": {
    sourceFile: "Excessive Haishedding Article .pdf",
    heading: "A timeline is more useful than counting every hair",
    paragraphs: [
      "Mark when the extra shedding became noticeable, then look back at the preceding weeks and months for illness, surgery, childbirth or a medicine change. Keep noting when your part or crown looks different, even if the amount in the shower varies. It is possible for shedding and progressive thinning to overlap.",
      "At your [hair and scalp visit](/hair-loss-clinic-bhubaneswar), describe what is new and whether the scalp is painful, inflamed or developing distinct patches. Bring a medication list rather than stopping a prescribed medicine on your own. See the [American Academy of Dermatology's guide to shedding and hair loss](https://www.aad.org/public/diseases/hair-loss/insider/shedding) for the distinction.",
    ],
  },
};

export const recurringSkinGuide: Article = {
  slug: recurringSkinGuideSlug,
  title: "Why Does Dry, Itchy Skin Keep Coming Back?",
  category: "Skin Health",
  readTime: "5 min read",
  excerpt: "Dry, itchy patches can return when the skin keeps losing moisture, encounters an irritant or has underlying inflammation. Where the patches appear, what happens before a flare and whether the itch disturbs sleep help a doctor tell the difference.",
  body: [],
  content: [
    { type: "heading", level: 2, text: "When it is more than a spell of dry skin" },
    { type: "paragraph", text: "Ordinary dryness can leave broad areas looking dull or flaky and feeling tight after washing. Dryness may become more noticeable during cooler weather, with repeated washing or after long, hot showers. If a patch repeatedly becomes itchy, changes colour, develops cracks or wakes you at night, it is worth asking whether inflammation is part of the problem." },
    { type: "paragraph", text: "Atopic eczema is one possible cause of recurring itch and inflammation. Irritant contact dermatitis can occur after repeated exposure to something such as detergent or soap. Allergic contact dermatitis has a different cause: the skin reacts to something it has become sensitised to. More than one issue can coexist, and a patch may look darker, lighter or grey rather than obviously red. A description or photograph alone is not enough to tell them apart." },
    { type: "heading", level: 2, text: "What the pattern of your flares can tell a doctor" },
    { type: "paragraph", text: "Where it happens can be as useful as how it feels. Repeated irritation on the hands may prompt questions about cleaning, gloves or frequent washing. A patch where a fragrance, jewellery clasp or hair product touches the skin can raise a different question. Look at the sequence over days, not just the last thing that touched your skin. Products you used comfortably before can still be relevant to the history." },
    { type: "paragraph", text: "Keep the notes simple: which area started first, when it flared, what changed at work or at home and whether the itch woke you up. Take a photograph in ordinary daylight if the patch looks different between appointments. If the main change was immediate stinging when you added a new serum or cream, see the [guide to skincare reactions](/knowledge/skincare-products-burning-itching-reactions) for what to record." },
    { type: "heading", level: 2, text: "What you can do while arranging a review" },
    { type: "paragraph", text: "For uncomplicated dryness, brief lukewarm washing, gentle cleansing and a fragrance-free cream or ointment applied after washing may help protect the skin barrier. Skip scrubs and avoid trying several new products on an inflamed patch at the same time. It can take someone more than one attempt to find a moisturiser they can comfortably use; bring the label if a product consistently seems to sting or make a patch worse." },
    { type: "paragraph", text: "A moisturiser can help with dryness without resolving every cause of recurring itch. Avoid repeatedly using someone else's cream or restarting an old prescription on a new rash without advice. If you were given a treatment for this rash, follow the instructions from the clinician who examined it and ask them to clarify the plan if it keeps returning." },
    { type: "heading", level: 2, text: "What to expect at a skin assessment" },
    { type: "paragraph", text: "At Radiance's [skin clinic in Nayapalli](/skin-clinic-bhubaneswar), start by describing the itch, changes in sleep or work, and what has or has not helped. Bring labels or photographs of regular products and any prescription already used for the rash. An examination helps the doctor decide whether the pattern looks like dryness, dermatitis or another skin problem and whether further investigation is useful. Patch testing is sometimes considered when allergic contact dermatitis is suspected, not as a routine test for dry skin." },
    { type: "paragraph", text: "Ask what the plan is for a flare, what to keep doing after the skin settles and when to return if the same area becomes itchy again. If you are travelling to Bhubaneswar, tell the team whether the rash comes and goes before choosing an appointment time. You can [find the clinic address and visit information](/contact) before leaving." },
    { type: "heading", level: 2, text: "When to seek help sooner" },
    { type: "paragraph", text: "Arrange an assessment when the itch keeps disrupting sleep, the same patches repeatedly crack, or a rash persists despite simpler skin care. Seek urgent medical advice if an inflamed patch becomes painful or warm, starts oozing, suddenly spreads or worsens, especially if you have a fever or feel unwell. These changes can indicate infection and are not a reason to wait for a routine consultation." },
  ],
  image: { ...radianceMedia.consultationRoom, alt: "Skin consultation room at Radiance Clinics in Nayapalli, Bhubaneswar" },
  seoTitle: "Recurring Dry, Itchy Skin: When to Get It Checked | Radiance Clinics",
  seoDescription: "Learn what recurring dry, itchy patches may mean, how dryness differs from dermatitis, which details to bring to a skin assessment and when to seek help sooner.",
  authorName: radianceEditorialTeam.name,
  authorType: "editorial-team",
  authorId: radianceEditorialTeam.id,
  reviewedBy: satyarthPrakash.name,
  reviewerId: satyarthPrakash.id,
  medicalReviewStatus: "MEDICALLY_REVIEWED",
  reviewEvidence: "Clinical source supplied by the clinic and explicitly confirmed as approved by Dr. Satyarth Prakash. Exact review date and source byline not confirmed.",
  publishedAt: patientGuidanceReleaseDate,
  updatedAt: patientGuidanceReleaseDate,
  sourceType: "mixed",
  sourceFiles: ["Skin Article .pdf"],
  primaryCommercialOwner: "/skin-clinic-bhubaneswar",
  relatedTreatments: ["/skin-clinic-bhubaneswar"],
  relatedArticles: ["skincare-products-burning-itching-reactions", "skin-care-doctor-bhubaneswar"],
  relatedAnswers: ["damaged-skin-barrier-or-dry-skin"],
  videoWatchSlugs: [],
  references: [
    { label: "American Academy of Dermatology: Diagnosis and treatment of dry skin", href: "https://www.aad.org/public/diseases/a-z/dry-skin-treatment" },
    { label: "American Academy of Dermatology: Contact dermatitis signs and symptoms", href: "https://www.aad.org/public/diseases/eczema/types/contact-dermatitis/symptoms" },
    { label: "NHS: Atopic eczema, including when to seek urgent help", href: "https://www.nhs.uk/conditions/atopic-eczema/" },
  ],
};
