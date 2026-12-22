# How recruiters and ATS process student/intern tech résumés (2025–2026)

Scope: US market; Summer 2027 internships in SWE, data/AI/ML, business/ops/consulting; CS undergrad graduating May 2028.
Source labels used below: **[Primary/academic]**, **[Vendor doc]** (ATS maker's own help docs), **[Vendor research]** (company that sells résumé/ATS tools, so it has a commercial interest), **[Survey org]** (NACE/SHRM), **[Press]**, **[Career center]**.
Research date: 2026-12-20. Some 2026 dates on third-party pages could not be independently checked.

---

## 1. Eye-tracking and skim-time evidence (Ladders 2012/2018 and later)

### Takeaway
The only eye-tracking skim-time evidence is Ladders' own work: about 6 seconds in 2012 and 7.4 seconds in 2018 for the initial screen. Job titles drew the most attention. Simple single-column layouts with clear headers and an F/E reading pattern did well, while multiple columns, clutter and long sentences did badly. It is vendor research and was never peer-reviewed or independently replicated, so treat it as directional.

### Cited Findings
- Ladders 2018: average initial résumé screen of **7.4 seconds**, up from about **6 seconds in 2012**. Coverage published Nov 8, 2018. **[Vendor research via Press]** — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/)
- Method in two stages: (1) recruiters who didn't know they were being timed sorted a stack of résumés (speed); (2) lab eye-tracking measured where they looked. **[Press summary of vendor study]** — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/)
- Layouts that did well: "simple layouts, with clear sections and heading titles"; layouts organized around **E- or F-pattern** reading, especially with bold titles and bulleted accomplishments. **[Press summary of vendor study]** — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/)
- Layouts that did badly: "cluttered layouts, a lack of white space on the page, **multiple columns** and long sentences"; missing section or job headers; text that doesn't guide the eye down the page. **[Press summary of vendor study]** — [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/)
- "Recruiters in our study spent more time focusing on **job titles** than on any other element." **[Vendor research, quoted in press]** — [Inc.](https://inc.com/peter-economy/want-your-resume-to-make-a-great-first-impression-a-surprising-new-study-reveals-how.html)
- Ladders also claimed an engaged recruiter spends as much time on page 2 as on page 1. That finding is about experienced candidates, not students. **[Vendor research]** — [Inc.](https://inc.com/peter-economy/want-your-resume-to-make-a-great-first-impression-a-surprising-new-study-reveals-how.html)
- The 2012/2014-era Ladders study was reported as using eye tracking on **about 30 professional recruiters**, a small sample. **[Press]** — [World Economic Forum](https://www.weforum.org/stories/financial-and-monetary-systems/what-recruiters-look-your-cv-resume/)
- The original Ladders 2018 PDF mirrors (bu.edu, csuglobal.edu) returned 404 on 2026-12-20, so the primary document could not be re-read. — [BU mirror (dead)](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf)

### Inferences
- With roughly 6–8 seconds for a first pass, the top third of the page and the left edge (titles, organization names, dates) do most of the work. For an intern with few job titles, the equivalent anchors are school/degree/grad date, project names and role titles. Make them bold and left-aligned.
- Single column, clear section headers, bulleted one-to-two-line accomplishments: the eye-tracking evidence and the ATS parsing evidence (§2) point the same way, so this is the low-risk default.
- The "6 seconds" figure is a first-pass screen time, not total review time. When a résumé passes that screen, a recruiter or hiring manager reads it longer.

### Gaps
- No independent or peer-reviewed replication of the Ladders skim-time figures was found, and none from 2023–2026.
- The Ladders 2018 sample size and recruiter demographics could not be confirmed because the primary PDF is offline.
- No eye-tracking data specific to student, intern or technical résumés was found.

---

## 2. What the major ATS actually do: parsing, auto-reject, what breaks

### Takeaway
Vendor documentation describes ATS as databases with parsing, search and filtering. Default auto-rejection on résumé *content* is uncommon. Rejections come from recruiters, from knockout or eligibility questions (work authorization, location, graduation date) and, more and more, from AI "fit" scoring that recruiters choose to act on. Greenhouse's own help docs name what breaks parsing: images, files over 2.5 MB, graphics, tables, headers/footers, **multi-column layouts**, contact details in text boxes or headers, and letter-spaced text.

### Cited Findings
**Greenhouse [Vendor doc]**
- Parse failure causes: résumés uploaded as an image rather than a document (.docx/.pdf); files **over 2.5 MB**; "graphics, photos, or word art"; "complex resumes with **tables, headers, and footers**"; **multi-column layouts**; contact details placed in headers, footers or text boxes; text with "spaces between the letters"; unclear section structure; incomplete job titles. When a parse fails, the résumé is still attached and someone enters the fields by hand. — [Greenhouse: Unsuccessful resume parse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse)
- Recruiters can turn on **Full Text Search** on the All Candidates page and search résumés for keywords. Results show a snippet of where the term appears. The doc doesn't say whether matching is exact, partial or Boolean. — [Greenhouse: Search resumes for keywords](https://support.greenhouse.io/hc/en-us/articles/115004600186-Search-resumes-for-keywords)

**Lever [Vendor doc]**
- Parses Word/.docx, **PDF**, RTF, WordPerfect, HTML and ODF; **cannot parse image files** (JPG/PNG); 10 MB maximum. Suggested test: if you can highlight the text with your cursor, it can be parsed. The parser fills name, organization and contact details into the candidate summary. — [Lever: Understanding resume parsing](https://help.lever.co/hc/en-us/articles/20087345054749)

**Workday [Vendor doc + third party]**
- Résumé parsing ("Autofill with Resume") fills application fields from the résumé. Per the admin guide, it does **not** autofill Languages or Skills, and employers can hide parsing for external candidates. **[Vendor doc]** — [Workday admin guide](https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html)
- Workday "often has trouble parsing the Work Experience section" into application fields, so candidates should check every autofilled field. **[Vendor research: Teal]** — [Teal](https://www.tealhq.com/post/workday-resume); [ResumeGeni](https://resumegeni.com/blog/workday-ats-resume-guide)
- A Workday product defect stopped résumé parsing on external career sites. It was marked resolved in 2025R1, which shows parsing can fail silently. **[Primary: university Workday status page]** — [UNR Workday](https://workday.nevada.edu/resume-parsing-on-the-career-site-is-not-functional/)
- Workday's acquired **HiredScore** AI "grades" candidates. Its Spotlight feature matches candidate info to requisitions; Fetch resurfaces earlier applicants for other roles. In *Mobley v. Workday* (N.D. Cal.), a nationwide ADEA collective was certified in May 2025, and in July 2025 the court extended its scope to applicants processed through HiredScore features. No merits ruling was found. **[Press/legal]** — [Holland & Knight](https://www.hklaw.com/en/insights/publications/2025/05/federal-court-allows-collective-action-lawsuit-over-alleged); [Fisher Phillips](https://www.fisherphillips.com/print/v2/content/41157/discrimination-lawsuit-over-workday's-ai-hiring-tools-can-proceed-as-class-action%3A-6-things-employers-should-do-after-latest-court-decision.pdf); [Workday HiredScore doc](https://doc.workday.com/hiredscore/en-us/workday-hiredscore/recruiter-productivity-/concept--candidate-profiles.html)

**Ashby [Vendor doc]**
- "AI-Assisted Application Review": admins set criteria in Job settings (or let Ashby generate them from the JD). The model labels each résumé against each criterion and cites the résumé text. Recruiters can filter or segment by criteria results and override them. Ashby says its AI does not rank candidates or make the decision. It is opt-in. — [Ashby product update](https://www.ashbyhq.com/product-updates/ai-assisted-application-review?full=true); [Ashby docs](https://docs.ashbyhq.com/ai-assisted-application-review); [Ashby: 1,500 résumés in 6 hours](https://www.ashbyhq.com/blog/recruiting/ai-assisted-application-review-in-practice)

**iCIMS, SmartRecruiters**
- No vendor help-center documentation on parsing failure modes or search was retrieved for these (see Gaps).

**Auto-reject evidence**
- Enhancv interviews (n=25 US recruiters, Sept–Oct 2025): **2/25 (8%)** said their ATS auto-rejects on content criteria (Bullhorn, BambooHR). The rest reject manually or only through eligibility or knockout filters. **44%** said their ATS has an AI/"fit" score; **8%** use it decisively, 36% only as a guide. Small sample, not representative. **[Vendor research]** — [Enhancv](https://enhancv.com/blog/does-ats-reject-resumes/)
- Recruiters attribute low response rates to application **volume**, not ATS filtering. **[Press]** — [ClearanceJobs, 2026](https://news.clearancejobs.com/2026/07/29/recruiters-reveal-ats-doesnt-kill-your-resume-its-overwhelming-volume/); [HiringThing](https://blog.hiringthing.com/applicant-tracking-systems-arent-excluding-job-applicants-people-are)

**MYTH: "75% of résumés are rejected by ATS before a human sees them"**
- The figure traces to a **2012 sales pitch by Preptel**, a résumé-optimization company that closed soon afterward and never published a method. It spread through citation chains (Forbes 2014 → CIO 2018 → CNBC 2019). **[Press/analysis]** — [The Interview Guys](https://blog.theinterviewguys.com/?p=1967); [RezScore: "Nobody has measured"](https://blog.rezscore.com/how-many-applicants-software-rejects-before-a-human-looks/); [IT Brief UK](https://itbrief.co.uk/story/study-reveals-ats-rarely-auto-rejects-cvs-debunks-75-myth); [Fortune 2014 citing Preptel](https://fortune.com/2014/08/22/how-to-keep-your-resume-from-getting-lost-in-cyberspace/)
- The claim still circulates in 2025–2026 press, e.g. TechRadar's headline "75% of resumes never reach a human". — [TechRadar](https://www.techradar.com/pro/75-of-resumes-never-reach-a-human-heres-the-hidden-reason-your-application-is-getting-rejected-by-ai)

**Columns and tables: conflicting tests (all vendor)**
- Enhancv's own test says modern ATS read two-column résumés correctly. **[Vendor research]** — [Enhancv](https://enhancv.com/blog/two-column-resume-ats-test/)
- AtsVerification: of six layouts, two-column was the only one flagged critical (score dropped 100→85); single-column parsed perfectly. Its methodology is not fully disclosed. **[Vendor research]** — [AtsVerification](https://atsverification.com/blog/ats-parsing-benchmark-2026/)
- Jobscan: many ATS can't read multi-column layouts or complex nested tables. **[Vendor research]** — [Jobscan](https://www.jobscan.co/blog/resume-tables-columns-ats/)
- Greenhouse, the ATS vendor itself, lists multi-column layouts and tables as parse-failure causes. That outweighs the résumé-builder vendors' claims. — [Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse)

**PDF vs DOCX**
- Greenhouse, Lever and Workday all accept text PDF and DOCX. Image-only or scanned PDFs fail. **[Vendor doc]** — [Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse); [Lever](https://help.lever.co/hc/en-us/articles/20087345054749)

### Inferences
- Design for the strictest documented parser (Greenhouse): single column; no tables, text boxes or icons; contact info in the body, not the document header/footer; standard section headings; file under 2.5 MB; a text PDF made from LaTeX/Word/Docs (not a scan or "print to image").
- A failed parse usually means a worse candidate record and weaker searchability, not an automatic rejection. On Workday, check the autofilled fields by hand.
- The real gate for interns is **knockout/eligibility questions** (work authorization, graduation date, location) plus recruiter triage under very high volume. Résumé formatting can't fix a knockout, so answer those questions accurately.
- AI criteria tools (Ashby, HiredScore) score against JD-derived criteria and cite résumé text. So **explicit, literal statements of required skills, in context**, matter more than before. Hidden or implied skills may come back as "does not meet".

### Gaps
- iCIMS and SmartRecruiters help-center pages on parsing and search were not retrieved. Their behavior is undocumented here.
- No vendor publishes parse-accuracy numbers by layout. All column/table tests are by résumé-tool vendors with commercial interests.
- Greenhouse's docs don't say whether Full Text Search does exact, stemmed or synonym matching.
- What share of internship pipelines use AI scoring decisively: no representative data, only the n=25 Enhancv figure.

---

## 3. Keyword matching, search behavior, stuffing and AI screening

### Takeaway
Recruiters do search and filter inside ATS, mostly by skills, then education and job title, so the literal JD terms need to be on the page. The evidence for synonym handling is weak, which argues for using the JD's exact phrasing as well as common variants (e.g. "Amazon Web Services (AWS)"). Hidden-text stuffing and prompt injection are detectable, increasingly screened for, and visible to the human reviewer. They are a net negative.

### Cited Findings
- Jobscan recruiter survey (n=384, Feb–Mar 2025): **99.7%** use filters in their ATS; **76.4%** filter by **skills**, **59.7%** by education, **55.3%** by **job title**, 50.6% by certifications, 43.4% by location. **[Vendor research — Jobscan sells keyword-optimization tools]** — [Jobscan State of the Job Search 2025](https://www.jobscan.co/state-of-the-job-search)
- Jobscan's own application data (2.5M applications): résumés whose title matched the target job title had a **10.6× higher interview rate**. This is correlational, self-selected data from its own users, and the headline's "11X" isn't in the body. **[Vendor research]** — [Jobscan](https://www.jobscan.co/state-of-the-job-search)
- Greenhouse supports full-text keyword search of candidate profiles and résumés. **[Vendor doc]** — [Greenhouse](https://support.greenhouse.io/hc/en-us/articles/115004600186-Search-resumes-for-keywords)
- Third-party guides claim Greenhouse supports Boolean operators and searches raw résumé text plus parsed fields. Not confirmed in Greenhouse docs. **[Vendor research, unverified]** — [ResumeGeni](https://resumegeni.com/greenhouse-ats-resume-guide)
- Ashby's AI criteria evaluation reads the résumé semantically and cites the text, so it is not pure exact-match. **[Vendor doc]** — [Ashby](https://docs.ashbyhq.com/ai-assisted-application-review)
- Enhancv: 76% of the 25 recruiters cited **natural** keyword use, not stuffing, as what they value. **[Vendor research]** — [Enhancv](https://enhancv.com/blog/does-ats-reject-resumes/)
- **Hidden prompt injection / white text:** a Duke/UNC study of about 200K résumés found hidden prompt injections in **~1%**, up **sevenfold between July 2024 and Nov 2025**. Some may come unknowingly from templates. **[Primary/academic]** — [Duke Pratt](https://pratt.duke.edu/news/thwarting-prompt-injection/); [arXiv paper](https://arxiv.org/html/2605.28999v1)
- Recruiters say hidden-text tricks fail and can cost interviews, because ATS strips formatting and the text becomes visible. Companies are updating software to detect it (NYT reporting, via Built In). **[Press]** — [Built In](https://builtin.com/articles/hidden-ai-prompts-in-resume)
- Career-services view: stuffing may raise rank in naive systems, but modern ATS increasingly down-weight isolated keywords and look for context. **[Career center, opinion]** — [Dartmouth Guarini](https://guarinigrad.dartmouth.edu/blog/2025/10/14/the-new-arms-race-ai-used-by-job-seekers-vs-that-used-by-employers/)
- AI adoption: SHRM 2025 Talent Trends found **43%** of organizations use AI in HR (26% in 2024), and recruiting is the top use at **51%** of those. A secondary source puts AI résumé screening at 44% of AI-for-recruiting users; that figure isn't confirmed on SHRM pages. SHRM's State of AI in HR 2026 (Dec 2025 survey, n=1,908) uses a different base and reports recruiting AI adoption at 27%, so the two aren't comparable. **[Survey org]** — [SHRM 2025 AI in HR](https://www.shrm.org/topics-tools/research/2025-talent-trends/ai-in-hr); [SHRM State of AI in HR 2026](https://www.shrm.org/in/topics-tools/research/state-of-ai-hr-2026/full-report); [SQ Magazine (secondary)](https://sqmagazine.co.uk/ai-recruitment-statistics.md)
- Jobscan: 23.12% of recruiters report greater reliance on AI/automation in hiring. **[Vendor research]** — [Jobscan](https://www.jobscan.co/state-of-the-job-search)

### Inferences
- For the base résumé, keep a **Skills section with canonical names** (Python, SQL, React, PyTorch, AWS, Excel, Tableau…). Then show the same skills **in context** in project and experience bullets, which satisfies both literal filters and context-aware AI criteria.
- Tailoring should mirror the JD's exact nouns: the title (e.g. "Software Engineering Intern" in a heading or summary line, where truthful) and the required tools. Spell out acronyms once ("Machine Learning (ML)").
- Never use white text, hidden keyword blocks or prompt injections. Also check any downloaded template for hidden text.

### Gaps
- No vendor documentation found on whether Greenhouse, Lever, Workday or iCIMS search expands synonyms or stems words.
- No independent (non-vendor) measurement of how much keyword match changes recruiter search ranking or callbacks.

---

## 4. Format conventions for students

### Takeaway
One page is the norm for students, and Google's own student guidance says so. Education goes first while in school. Include GPA if it's 3.0+ (the most common cutoff), though GPA screening has dropped from 73% of employers (2019) to about 38–46% (2025–26). Internship and project quality weigh as much as or more than GPA. Use a simple format with standard headers (Education, Experience, Projects, Skills). Objectives and photos aren't expected in the US.

### Cited Findings
- Google's student guidance: "Keep it short: Aim for one page." **[Employer primary]** — [Google Careers: Students applying to Google](https://careers.google.com/stories/applying-to-google)
- A Google recruiter on the Google Students blog: new grads "probably want to stick to one page" but shouldn't treat it as absolute if the content is relevant. This is older (2011–2015). **[Employer primary, older]** — [Google Students blog](https://students.googleblog.com/2011/09/recruiter-tips-tricks-preparing-your.html)
- Google recruiters' "X-Y-Z" bullet formula ("Accomplished [X] as measured by [Y], by doing [Z]") as reported in press. **[Press reporting employer advice]** — [Inc.](https://www.inc.com/bill-murphy-jr/google-recruiters-say-these-5-resume-tips-including-x-y-z-formula-will-improve-your-odds-of-getting-hired-at-google.html)
- MIT CommLab: engineering/technical reviewers expect a clear, simple format with headers like Education, Experience, Skills, and warn against overselling. **[Career center]** — [MIT EECS CommKit](https://mitcommlab.mit.edu/eecs/commkit/cvresume)
- University of Florida Technical Resume Guide: technical résumés emphasize hard skills, tools and projects; generic internet templates are discouraged as hard to modify. **[Career center]** — [UF CareerHub](https://careerhub.ufl.edu/resources/technical-resume-guide/)
- GPA screening (NACE): **73.3%** of employers in 2019; an all-time low of **37%** in 2023; **46%** in Job Outlook 2025 (fall survey, Aug–Sept 2024); **under 40%** in the Spring 2025 update (n=216); about **42%** for 2026 (via a University of Oregon summary of NACE Job Outlook 2026). **[Survey org]** — [NACE: GPA use falls](https://naceweb.org/talent-acquisition/candidate-selection/use-of-gpa-as-candidate-selection-tool-falls); [NACE Job Outlook 2025 Spring Update](https://naceweb.org/research/reports/job-outlook/2025/spring-update); [UO summary of 2026](https://mohr.uoregon.edu/blog/2025/12/08/2026-job-market-trends-every-student-should-know/)
- Among employers that screen by GPA, **3.0** is the most common cutoff (8 of 9 industries in 2019 data). **[Survey org, older data]** — [NACE](https://naceweb.org/talent-acquisition/candidate-selection/use-of-gpa-to-screen-candidates-continues-fall-drops-nearly-3-percent-this-year); [Illinois summary](https://ontheline.web.illinois.edu/job-market/)
- Whether or not they screen by GPA, employers weight **major and internship experience** heavily. About two-thirds use skills-based hiring for entry-level roles. **[Survey org]** — [NACE skills-based hiring](https://naceweb.org/talent-acquisition/trends-and-predictions/nearly-two-thirds-of-employers-use-skills-based-hiring-practices-for-new-entry-level-hires); [NACE 2026 press release](https://naceweb.org/about-us/press/2026/skills-based-hiring-grows-but-college-students-dont-fully-understand-it)
- Third-party guides advise listing Education first for students and adding relevant coursework (e.g. Data Structures, Operating Systems) for tech internships. **[Opinion/commercial]** — [Exponent](https://blog.tryexponent.com/google-resume/)
- Jobscan data: an optimized LinkedIn profile correlates with a 2.2× interview rate (correlational, vendor). **[Vendor research]** — [Jobscan](https://www.jobscan.co/state-of-the-job-search)
- GitHub links: commentary says a link helps prove skills but an empty or tutorial-only profile hurts. Opinion, not tested. **[Opinion/commercial]** — [Codecademy](https://www.codecademy.com/resources/blog/how-to-use-github-to-strengthen-your-resume)

### Inferences
- Base layout: name + contact line (email, phone, city/state, LinkedIn, GitHub, portfolio) in the body text → **Education** (school, BS CS, expected May 2028, GPA if ≥3.0, short relevant coursework line) → Experience → Projects → Skills. Put Projects above Experience when projects are stronger, which is likely for a sophomore/junior.
- Skip the objective/summary by default. A one-line, title-matched headline is optional when tailoring, since title match correlates with interviews in the vendor data. Skip a photo (US norm). Use a file name like `Firstname_Lastname_Resume.pdf` (convention; no study found).
- Only link a GitHub that has real, readme'd, finished projects, which ties directly to the user's build-sprint plan.

### Gaps
- No US study measures the callback effect of a photo, an objective/summary, or the coursework section for tech interns.
- No authoritative source on file-naming effects.
- No Stanford, CMU or Berkeley CS career-center guide was retrieved for section order or GPA policy. A NACE "should students include GPA" page timed out.
- No measured evidence on whether "omitting GPA" is read as a negative signal.

---

## 5. Callback-rate studies and experiments on résumé features

### Takeaway
The strongest causal evidence for student résumés is Kessler, Low & Sullivan's incentivized résumé rating (AER 2019): employers value higher GPA **and** the quality and quantity of internships, give extra credit to prestigious or substantive internships, and give **no credit to summer work-for-pay jobs** like barista or cashier. They would take a 3.6 GPA with a prestigious internship over a 4.0 without one. No field experiment testing GitHub/projects on SWE callbacks was found.

### Cited Findings
- Kessler, Low & Sullivan, "Incentivized Resume Rating" (NBER w25800; AER 2019): employers rated hypothetical résumés, with real Penn job seekers matched to their preferences. Employers value higher GPAs and the quality and quantity of summer internships, place extra value on prestigious and substantive internships, and do not appear to value summer jobs. **[Primary/academic]** — [NBER PDF](https://users.nber.org/~kesslerj/papers/KesslerLowSullivan_IncentivizedResumeRating_2019.pdf); [NBER w25800](https://nber.org/system/files/working_papers/w25800/w25800.pdf)
- Same study: firms would choose a **3.6 GPA + prestigious internship** over a 4.0 without one. Women and minority candidates got about half the boost from prestigious internships. **[Press summary of academic]** — [Wharton Knowledge](https://knowledge.wharton.upenn.edu/article/uncovering-hiring-bias/)
- Context: the study was of Penn students seeking first full-time jobs with employers recruiting via Penn's career center, so it's elite-school and mostly finance/consulting/tech. **[Primary/academic]** — [Wharton revision PDF](https://faculty.wharton.upenn.edu/wp-content/uploads/2018/09/KesslerLowSullivan_Revision1.pdf)
- Jobscan correlational data: title match 10.6×, bachelor's degree 6.1×, cover letter 3.4×, optimized LinkedIn 2.2× interview rate. These come from Jobscan users' self-tracked outcomes, are confounded, and are not experiments. **[Vendor research]** — [Jobscan](https://www.jobscan.co/state-of-the-job-search)

### Inferences
- For a student with no prestigious internship yet: substantive, technical project work with measurable outcomes is the closest substitute for "substantive internship". Frame projects like jobs (title, stack, outcome, scale). Generic part-time jobs earn little credit, so compress them to one line or drop them for tech roles unless they show leadership or ops skill (relevant for business/ops).
- GPA still pays off where it is screened (finance, consulting, some big tech), so include it if ≥3.0.

### Gaps
- No audit or field experiment found on GitHub links, personal projects, hackathons, one vs two pages, or layouts for tech/intern callbacks.
- No 2023–2026 replication of Kessler et al. for tech internships specifically.

---

## 6. How high-volume internship pipelines screen

### Takeaway
Volume is extreme. Goldman Sachs received **360,000** internship applications for about 2,600 spots in 2025 (0.7%), and tech roles can draw 2,000+ applicants per opening, so first-pass review is fast triage plus knockouts and, more and more, AI criteria tools. Documented first-pass signals: school/degree/grad date (eligibility), internship/experience quality, GPA (where screened), and literal skill/title match. Applying early helps at many companies because of rolling review.

### Cited Findings
- Goldman Sachs 2025 summer internship: **360,000+** applications (+15% vs 2024), about **2,600** positions, **0.7%** acceptance. 2024: 315,126 applications, 0.9%. Below 1% again in 2026. **[Press]** — [Fortune 2025](https://fortune.com/2025/06/16/goldman-sachs-internship-summer-analysts-wall-street-tpg-olaplex-red-lobster/); [Fortune 2026](https://fortune.com/2026/06/08/exclusive-goldman-sachs-intern-acceptance-rate-falls-below-1-for-third-straight-year/)
- Recruiter estimates: entry-level roles get 400–600 applicants per opening; tech roles can reach 2,000+. **52%** of recruiters review in arrival order (applying early helps); 36% review in batches. n=25, estimates. **[Vendor research]** — [Enhancv](https://enhancv.com/blog/does-ats-reject-resumes/)
- Knockout questions (work authorization, certifications, location) are used widely; Enhancv reports 84%–100%, an inconsistency in its own write-up. **[Vendor research]** — [Enhancv](https://enhancv.com/blog/does-ats-reject-resumes/)
- An Ashby customer case study: a recruiter reviewed **1,500 résumés in 6 hours** using AI criteria review. This shows how AI-assisted triage works at volume. **[Vendor research/case study]** — [Ashby](https://www.ashbyhq.com/blog/recruiting/ai-assisted-application-review-in-practice)
- Google recruiters say they "simply don't have enough time to review resumes in detail", so a résumé should be one page and show highlights only. **[Employer, via career center/press]** — [Google Careers](https://careers.google.com/stories/applying-to-google); [Michigan alumni: Google recruiter do's/don'ts](https://alumni.umich.edu/michigan-alum/google-recruiters-five-dos-donts/)
- Recruiters attribute low response to volume, not ATS rejection. **[Press]** — [ClearanceJobs 2026](https://news.clearancejobs.com/2026/07/29/recruiters-reveal-ats-doesnt-kill-your-resume-its-overwhelming-volume/)

### Inferences
- The likely first reader in big tech, banks and consulting is a recruiter or coordinator doing fast triage, often helped by ATS filters or AI criteria. A hiring manager or engineer sees the résumé only after that.
- Apply early in the cycle. Summer 2027 postings in big tech and banks open around Jul–Sep 2026; some already have.
- Referrals and campus channels bypass much of this volume. That is widely asserted, but no measured source was retrieved in this pass (see Gaps).

### Gaps
- No primary published data from Google, Meta, Amazon, Microsoft, McKinsey or BCG on intern applicant counts or on who reads first.
- No measured data on referral vs cold-application callback rates for interns. Not retrieved here.
- Whether big-tech intern pipelines use AI scoring on résumés, and how decisively, is not publicly documented.
