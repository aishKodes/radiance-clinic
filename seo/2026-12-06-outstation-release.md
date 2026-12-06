# Outstation visits and patient guidance | 6 December 2026

People travelling to Radiance Clinics now have a district directory at `/locations#nearby-towns`. The town pages describe the journey to the single clinic in Nayapalli, Bhubaneswar; they do not advertise branches outside the city. The six existing outstation landing pages, commercial owners, SEO titles and redirects are unchanged. Each new page has source-linked travel information, a map from the town to the clinic address, a town-specific appointment and return plan, and tracked booking, call and WhatsApp actions. Timetables and journey times are not presented as fixed.

| District | New guide slugs under `/locations/` |
| --- | --- |
| Khordha | `khordha`, `jatni`, `begunia`, `balipatna`, `tangi`, `balugaon`, `banpur` |
| Puri | `pipili`, `nimapara`, `sakhigopal`, `delang`, `konark`, `kakatpur`, `brahmagiri` |
| Cuttack | `choudwar`, `athagarh`, `banki`, `salepur` |
| Nayagarh | `nayagarh` |
| Jagatsinghpur | `jagatsinghpur` |

## Approved patient education

Dr. Satyarth Prakash's medical approval of all 11 supplied sources was confirmed by the clinic representative. This did not confirm original PDF authorship or the date of the reviews. The new guide is credited to Radiance Editorial Team with Dr. Satyarth Prakash as medical reviewer. The updates to existing pages are labelled as additional medically reviewed editorial guidance, separate from the original bylines. The PDFs themselves are not distributed.

| Supplied source | Canonical destination | Decision |
| --- | --- | --- |
| `Hair Transplant.pdf` | `/knowledge/when-hair-transplant-may-not-be-right` | Add age and donor-planning scenarios; preserve the suitability owner. |
| `Hairfall1.pdf` | `/knowledge/bhubaneswar-water-hair-fall-hard-water` | Add a timeline for hair changes after moving; do not assume water is the cause. |
| `Pimples Article.pdf` | `/doctor-answers/why-acne-keeps-returning` | Add an appointment checklist for recurring acne. |
| `Dandruff Article.pdf` | `/knowledge/dandruff-frizzy-oily-hair` | Add practical notes for tracking the return of scalp symptoms. |
| `Oily Skin Article .pdf` | `/knowledge/tiny-facial-bumps-blackheads` | Add a way to record shine, bumps and irritation separately. |
| `Receding Hairline.pdf` | `/knowledge/receding-hairline-early-thinning` | Add a comparable photo checklist without suggesting self-diagnosis. |
| `Dark Spots and Tanning Article .pdf` | `/knowledge/why-tanning-despite-sunscreen-bhubaneswar` | Add a timeline for darkening after sun exposure versus irritation. |
| `Skin Article .pdf` | `/knowledge/recurring-dry-itchy-inflamed-skin` | Publish a separate guide for recurring itch and inflammation, distinct from dry-skin and product-reaction answers. |
| `Hairloss Article.pdf` | `/knowledge/hair-loss-causes-and-assessment` | Add four questions for the end of an assessment. |
| `Pigmentation Article.pdf` | `/doctor-answers/why-melasma-returns` | Add questions to consider before repeating a procedure. |
| `Excessive Haishedding Article .pdf` | `/concerns/hair-loss-scalp/sudden-hair-shedding` | Add a trigger timeline and medication-history notes. |

## Verification and measurement

- `npm run seo:regression` checks the 37 protected URLs and adds coverage for the outstation directory, unique town content, sitemap, single clinic entity, contact links and the reviewed Skin guide. Set `SEO_REGRESSION_BASE_URL=https://www.radianceclinics.com` to test production.
- Search Console discovery and indexing are separate from technical indexability. Measure the `/locations/` cohort by landing page and compare repeatable windows; do not count an omitted query as zero.
- In analytics, filter `page_type = outstation_guide` for `hair_call_click`, `hair_whatsapp_click` and `book_appointment_click`. Use these as intent signals and reconcile booked or attended appointments in clinic records; a tap is not a confirmed appointment.
