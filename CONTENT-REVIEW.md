# Content review: what to confirm with Chevalier Law LLC

Checked against the firm's current website (chevalierlawllc.com) on 8 Dec 2026.

Legend: ✅ taken from the firm's current site · ✏️ drafted from the firm's published lawyer profiles, needs the firm's sign-off · ⛔ placeholder or unverified, hidden or removed

## Firm-level copy

| Where | Status | Notes |
|---|---|---|
| Home hero "Your Trusted Legal Adviser" + tagline | ✅ | Matches the current homepage ("adviser" spelling). |
| Who We Are / clients list (Home, About) | ✅ | From the current About page. |
| Curtis association (Home, About) | ✅ | From the current site. Ask the firm if it wants the Curtis logo or link. |
| Three principles: Deep Expertise / Personalised Service / Integrity | ✏️ | Came from the old site template, not the firm. Ask the firm to confirm or replace. |
| About: Our History, Awards & Accolades | ⛔ hidden | The old text claimed directory recognition that could not be verified. The firm needs to supply this copy. |
| Contact: address, phone, fax, email | ✅ | |
| Contact: opening hours and "Getting here" directions | ✏️ | Not on the current site. Confirm with the firm. |
| Disclaimer page | ✏️ | Generic wording. The firm should approve it and supply a privacy / PDPA notice. |
| Removed earlier: stats strip, testimonials, "one of Singapore's biggest firms", "30 years combined experience" | ⛔ removed | Not true or not verifiable. |

## Practice areas

The current site has 9 practice areas. ✅ marks those 9, where the overview text comes from the current site. "Our work includes" lists and summaries are short restatements of that text. Representative matters are taken from the lawyers' profiles on the current site.

| Practice | Status |
|---|---|
| Capital Markets, M&A, Private Equity & Funds, Corporate & Commercial, Corporate Real Estate, Corporate Secretarial, Arbitration & Commercial Litigation, China Practice, Private Client | ✅ |
| Banking & Finance | ✏️ Not on the current site. Drafted from the Chong Eng Wee, Melissa Leong and Lim Bee Li profiles. |
| Construction Disputes | ✏️ Drafted from the Lim Bee Li and Ng Fang Yao profiles. |
| Shipping, Trade & Insurance (new) | ✏️ Ng Fang Yao heads this practice per his profile. Drafted from his profile. |
| International Arbitration | ✏️ Drafted from the Lim Bee Li, Ng Fang Yao and Melissa Leong profiles. |
| IP Strategy & Protection, Technology Transactions, Data Privacy | ✏️ Drafted from Alvin Lim's profile. Data Privacy is thin: ask the firm for more. |
| Family Law | ✏️ Drafted from Melissa Leong's profile. |
| Mediation, Regulatory Advisory, Senior Counsel Services, Corporate Tax | ⛔ hidden. No lawyer profile supports them. "Senior Counsel" could mislead because the firm lists no SC. Set `hidden: false` in data/practice-areas.ts once the firm confirms. |

## People

| Person | Status | Notes |
|---|---|---|
| Chong Eng Wee, Lim Bee Li, Alvin Lim, Melissa Leong | ✅ bios | Bios match the current site. |
| Chong Eng Wee | ⛔ removed | The education listed (Manchester, NUS) is not on his profile and was unverified. Replaced with his admissions. Confirm education. |
| Alvin Lim | ⛔ removed | His "experience" list was a copy of Lim Bee Li's cases, and his education ("Manchester") was copied too. Ask for his own highlights and education. |
| Melissa Leong | fixed | Phone corrected to +65 6980 8715 (it showed Lim Bee Li's number). |
| Nadiah Masud, Ng Fang Yao, Wong Zhen Yang, Kenn, Vanessa Poon | ✏️ | Their entries held Melissa Leong's bio, email and phone. Rewritten from each person's own profile on the current site. The firm should confirm. |
| Wong Zhen Yang, Kenn | missing | No phone or email on the current site. Ask the firm. |
| Kenn, Vanessa Poon | missing | Year or jurisdiction of call incomplete. |
| Lawyer ↔ practice mapping (`practices` in data/people.ts) | ✏️ | Based on each profile's stated practice group and work highlights. Ask the firm to confirm who should appear on which practice page. |

| Sin Kai Sheng (new, Corporate, Capital Markets & China) | pending | Profile being prepared by him: title, bio, education, admissions, contact details and photo to come. Shows "profile coming soon" until then. |
| Mark Go, Casey Yew, Zhao Bing Ying, Wong Tuck Yan | removed | Removed from the site on the firm's instruction (9 Dec 2026). |

## Knowledge & Insights

All 3 articles in data/insights.ts, and both files in content/posts/, are template placeholders: generic titles, invented dates and no author. The current site has no articles. They are now hidden with `sample: true`, and the Insights page shows "Articles coming soon". Ask the firm for real articles.
