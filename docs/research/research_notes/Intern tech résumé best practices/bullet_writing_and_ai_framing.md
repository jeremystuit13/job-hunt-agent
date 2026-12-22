# Bullet writing, section content and AI-assisted-work framing for tech internship résumés (2025–2026)

Source legend: [V] = vendor/commercial source with a product to sell (résumé builders, prep companies, assessment tools). [U] = university career center. [P] = primary company source.

## Bullet formulas and their evidence (XYZ, STAR/CAR, impact-first)

### Takeaway
Big-tech-origin guidance (Google's XYZ) and university career centers agree on one structure: action verb + what you did + a measurable outcome. The order can change, and the formula works as a checklist, not a fixed template. No source offers controlled evidence that one formula beats another. The case rests on recruiter authority and consensus.

### Cited Findings
- Laszlo Bock, then Google's SVP of People Operations, popularized the formula in a LinkedIn post dated Sept 29, 2014. Google's wording, as quoted by Inc., is "Accomplished [X] as measured by [Y], by doing [Z]." His argument was that accomplishments without a concrete measure don't stand out. — [Inc.](https://www.inc.com/bill-murphy-jr/google-recruiters-say-these-5-resume-tips-including-x-y-z-formula-will-improve-your-odds-of-getting-hired-at-google.html); [Cal State LA copy of the post](https://www.calstatela.edu/sites/default/files/formula_for_a_winning_resume.docx). (I could not open the original LinkedIn URL; it returned 404.)
- The order need not be exact. The formula works as a check that all three parts are present, and copy-pasting the bracket template is discouraged. — [Simplify [V]](https://simplify.jobs/blog/how-to-use-the-xyz-resume-format); [Teal [V]](https://www.tealhq.com/post/xyz-resume)
- If every bullet follows the formula perfectly, the résumé "starts sounding like it was assembled in a lab." — [Random Recruiter (Substack)](https://randomrecruiter.substack.com/p/transform-your-resume-with-the-google-xyz-method)
- Tech Interview Handbook's work-experience template is "[Accomplishment summary]: [Action] that resulted in [quantifiable outcome]." It says to list your top accomplishments: "Highlighting a few of your best achievements is better than including many 'average' achievements." — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- MIT's OCW engineering-communication course (Spring 2026) teaches "action verb + what you did + (outcome or skill if possible)." — [MIT OCW RES.16-9960 [U]](https://ocw.mit.edu/courses/res-16-9960-the-engineering-students-guide-to-effective-technical-communication-spring-2026/mitres_16_9960s26_gsa_01resume_experience.pdf)
- Weber State says a bullet that only describes the task is unacceptable and should show results. — [Weber State [U]](https://www.weber.edu/wsuimages/business/pdfs/career-services/resume-bullet-points.pdf)
- Gayle Laakmann McDowell (*Cracking the Coding Interview*, *The Google Resume*) puts accomplishments over duties. She also says to check that each bullet is something you personally accomplished; team results count only if you drove them. — [Gayle.com / Dice, 2013](https://www.gayle.com/blog/2013/04/04/how-to-make-your-resume-bullets-jump); [Firsthand/Vault](https://firsthand.co/blog/resumes-cover-letters/15-resume-tips-for-tech-jobs/)
- University at Buffalo's ML guide recommends a "skill: accomplishment" framing, e.g. "Reduced model training time by 40% through efficient parallel processing techniques." — [UB Career Design Studio [U], Oct 2025](https://careerdesignstudio.buffalo.edu/blog/2025/10/28/ml-engineer-resume-guide-and-templates/)

### Inferences
- In practice XYZ, CAR and impact-first produce the same bullet: a strong verb, a concrete action with named tech, and a result. Writing results first ("Cut X by Y% by doing Z") suits skimming readers. Varying the order across bullets avoids the uniform, machine-made look (see the AI-filler section).
- STAR suits interviews and cover letters more than one-line bullets. None of the sources recommend full STAR in a bullet.

### Gaps
- I found no controlled study (A/B or callback experiment) showing that XYZ-style bullets raise interview rates. The evidence is authority and consensus.
- I could not retrieve Google's own careers page text with the formula; google.com/about/careers/applications/how-we-hire/ had no résumé tips.

## Metrics: importance, what students can quantify, and inflation risk

### Takeaway
Every source says to quantify, but student metrics can be inputs (scale, data size, users, latency, test coverage, experiments run) as well as business outcomes. 2025–2026 sources stress more than before that numbers must be verifiable and defensible in an interview, because recruiters now distrust polished, ungrounded claims.

### Cited Findings
- Not every bullet needs a percentage. Scale, frequency, time saved and outcomes also work as measures. — [Teal [V]](https://www.tealhq.com/post/xyz-resume) / [resume.io [V]](https://resume.io/blog/xyz-resume-format)
- Strong data-science bullets usually carry two numbers: the scale of the data and the outcome. When outcomes can't be measured, quantify inputs (dataset size, number of experiments, stakeholders briefed). Bullets with no number read as duties. — [Enhancv [V]](https://enhancv.com/resume-examples/data-science-intern/); [Jobscan [V]](https://www.jobscan.co/resume-examples/computer-engineering/machine-learning-resume)
- Metrics to consider for intern DS/ML work include model lift, error reduction, runtime savings, dataset size and experiment results. — [Enhancv [V]](https://enhancv.com/resume-examples/data-science-intern/)
- Tech Interview Handbook says to "try to quantify your achievements." It also suggests showing depth in a language through lines of code written (e.g. "Over 10,000 lines"). — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- MIT CommKit: quantify experience and use action verbs, "but don't oversell." — [MIT CommKit [U]](https://mitcommlab.mit.edu/eecs/commkit/cvresume)
- Robert Half (Nov 2025, 2,000+ hiring managers): 65% of US hiring managers say AI-enhanced résumés have made candidates' skills harder to verify. — reported via [search summary of Robert Half coverage]; see [HR Dive](https://www.hrdive.com/news/job-candidates-ai-usage-is-obscuring-their-viability-report-finds/875232/) (not opened in full)
- Simplify's analysis: "Ungrounded bullets fail follow-up questions in interviews." It recommends adding "numbers only you can verify." — [Simplify [V], Aug 2026, updated Nov 2026](https://simplify.jobs/blog/can-recruiters-tell-if-ai-wrote-your-resume)
- MyConsultingCoach: remove anything "vague, inflated, or generic." — [MyConsultingCoach [V]](https://www.myconsultingcoach.com/consulting-resume)

### Inferences
- Defensible student metrics for side projects include: test count and coverage, p95 latency or throughput from a benchmark you ran, dataset rows or records processed, model accuracy, F1 or AUC on a held-out set (name the baseline), real users, GitHub stars or installs, hours a week saved for a named user group, cost per run, and uptime.
- Any number on a résumé should be reproducible from the repo, such as a benchmark script, an eval notebook or a README table. Interviewers increasingly probe it (see the AI-assisted-work section). This matters most for the coordinator's plan to list projects before they're built. A bullet's metric must be one the finished project will actually produce, or the bullet must be edited before submission.

### Gaps
- I did not open the Robert Half primary release. The 65% figure comes from search-result summaries of press coverage.
- I found no data on how recruiters weigh student-project metrics against internship metrics.

## Verbs, tense, length, bullets per role, phrasing to avoid, first person

### Takeaway
Start each bullet with a specific past-tense action verb (present tense for ongoing work). Don't use first person. Keep bullets to one or two lines. Use a few strong bullets per entry (about 2–4 for projects and internships at intern level). Cut "responsible for", "duties included", "helped with" and stacks of buzzword adjectives.

### Cited Findings
- MIT CAPD: start with a strong verb and avoid "I" and "me". Example: "Managed a team of three." — [MIT CAPD [U]](https://capd.mit.edu/resources/career-toolkit-crafting-an-effective-resume/)
- MIT CommKit: pick verbs that show impact and match your actual contribution, e.g. "led" or "developed" over "participated" or "researched." — [MIT CommKit [U]](https://mitcommlab.mit.edu/meche/commkit/cv-resume/)
- BU Engineering: avoid "Responsible for…" and "Duties included…". — [BU [U]](https://www.bu.edu/eng/files/2022/07/Better-Bullet-Points-for-Resumes.pdf)
- McDowell: keep bullets to one or two lines. Bullets of three or more lines look like paragraphs and get skipped. — [Exponent [V] quoting McDowell](https://www.tryexponent.com/blog/software-engineering-resume-checklist)
- Tech Interview Handbook: one page, "use action words," "use an active voice," 0.5-inch margins minimum, 10 pt minimum font, summary under 50 words. — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- UB's ML guide suggests about 5–7 bullets for each of the two most recent roles. That guidance is written for experienced engineers. — [UB [U]](https://careerdesignstudio.buffalo.edu/blog/2025/10/28/ml-engineer-resume-guide-and-templates/)
- Simplify: keep past tense consistent for previous roles; read bullets aloud and rewrite any line you wouldn't say in a phone screen; prefer plain verbs ("built," "cut," "shipped"). — [Simplify [V]](https://simplify.jobs/blog/can-recruiters-tell-if-ai-wrote-your-resume)
- Buzzword adjectives such as "dynamic," "results-driven," "detail-oriented" and "self-starting" are flagged as filler and as AI tells. — [Simplify [V]](https://simplify.jobs/blog/can-recruiters-tell-if-ai-wrote-your-resume); [Careerminds [V]](https://careerminds.com/resources/the-most-overused-resume-buzzwords)

### Inferences
- On a one-page intern résumé with 3–4 projects plus any job, 2–3 bullets per project and 3–4 for the most relevant role is a sensible allocation. The 5–7 figure from UB is for experienced engineers.
- The Simplify finding that AI bullets cluster at 14–18 words suggests varying length within the one-to-two-line limit.

### Gaps
- No primary source gives a character count per bullet. "One to two lines" (roughly 100–200 characters at 10–11 pt) is the most specific consensus found.

## Tailoring, mirroring JD language, skills-section structure, proficiency levels, soft skills

### Takeaway
Tailor every application. Mirror the job description's exact terms where they're true, but don't stuff keywords. Group skills by category (Languages / Frameworks & Libraries / Tools & Platforms). List fewer, accurate skills with the strongest first. Skip self-rated proficiency bars and soft-skill lists; show soft skills through bullets.

### Cited Findings
- Tech Interview Handbook: "closely imitate the language within the job description." Put keywords in Skills, Experience and Education. Spell out abbreviations alongside the acronym (e.g. Amazon Web Services and AWS). Avoid keyword stuffing. Match keyword frequency to each skill's importance. For a general résumé, run 3–5 job descriptions through a word-frequency tool. — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- Tech Interview Handbook's skills format is "[Skill summary]: [skills separated by |]" for languages, frameworks and databases. It does not mention proficiency levels. — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- UB: "Tailor your resume for every application." List what the team is hiring for. "It's better to highlight fewer skills than to overstate your abilities." Put strongest skills first, since readers treat them as your most comfortable. Group by category. Repeat skills inside bullets for ATS and LinkedIn search. — [UB [U]](https://careerdesignstudio.buffalo.edu/blog/2025/10/28/ml-engineer-resume-guide-and-templates/)
- Dice (Jan 2026, quoting LHH's Nicole Gable): AI can list a "team mindset" but can't show how you developed or used it. Generic soft-skill claims without a story are a tell. — [Dice](https://www.dice.com/career-advice/how-to-keep-an-ai-resume-from-hurting-your-job-hunt)
- Generic phrases like "team player" and "results-driven" are flagged as filler. — [Enhancv [V]](https://enhancv.com/blog/signs-of-ai-generated-resume/)
- Keep LinkedIn and GitHub consistent with the résumé, because recruiters check them. — [Dice](https://www.dice.com/career-advice/how-to-keep-an-ai-resume-from-hurting-your-job-hunt)

### Inferences
- For a base-plus-tailoring workflow, the base should hold a superset of true skills and project bullets. Each tailored version reorders the Skills categories, swaps in the projects that best match the job description, and rewrites 1–3 bullet phrases to use the posting's nouns (e.g. "ETL pipeline" versus "data ingestion").
- Proficiency labels ("Proficient: Python; Familiar: Go") are not endorsed or condemned by any source found. Ordering by strength and leaving out weak skills achieves the same thing with less risk. Skill bars or percentages aren't recommended anywhere and parse poorly.

### Gaps
- I found no recruiter data on whether "Proficient/Familiar" labels help or hurt.
- I found no data on ATS keyword-matching behavior in specific ATSs (Greenhouse, Workday, Lever); another researcher may cover ATS.

## AI-assisted work: how hiring managers view it, how to describe it, what interviews ask

### Takeaway
By 2025–2026, major employers treat AI coding tools as a normal part of the job. Canva requires them in interviews, and Meta piloted an AI-enabled coding round. Using AI is not the issue. Not being able to explain, verify or own the code is the red flag. Present AI-assisted projects by showing your judgment: design decisions, verification (tests, evals), and what you fixed or rejected. Expect to defend any line of the repo.

### Cited Findings
- Canva (Simon Newton, Canva Engineering Blog, June 11, 2025) expects candidates for frontend, backend and ML roles to use Copilot, Cursor or Claude in technical interviews. It evaluates whether candidates know when to use AI, break down ambiguous requirements, find and fix problems in AI-generated code, and hold output to production standards. Engineers must "take full ownership" of code whether they or the AI wrote it. Successful candidates "didn't just prompt AI and accept whatever it generated." Candidates with little AI experience struggled for lack of judgment in steering it. — [Canva Engineering [P]](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews); [The Register](https://www.theregister.com/2025/06/11/canva_coding_assistant_job_interviews/)
- Meta piloted an AI-enabled coding interview from about October 2025. It replaces one onsite coding round, runs 60 minutes, and uses CoderPad with a built-in AI assistant. (These details come from CoderPad, a Meta partner, and interviewing.io, not from a Meta primary source.) — [CoderPad [V]](https://coderpad.io/blog/hiring-developers/ai-in-the-interview-is-not-cheating-it-is-the-job-according-to-meta/); [interviewing.io [V]](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples)
- Stack Overflow 2025 Developer Survey (49k+ responses, released July 29, 2025): about 80–84% of developers use or plan to use AI tools. More developers distrust AI accuracy (46%) than trust it (33%), and 3% "highly trust" it. Favorable sentiment fell to 60% from 72% in 2024. Claude Sonnet was the most admired model (67.5%). — [Stack Overflow blog](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/); [Stack Overflow press release](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/); [survey AI section](https://survey.stackoverflow.co/2025/ai)
- A hiring manager describes a new graduate with five clean, working portfolio projects who couldn't explain one part of his own code. Some companies now have candidates vibe-code live and then explain the result. — [Frontend Mentor hiring blog [V]](https://hiring.frontendmentor.io/blog/vibe-coding-evaluate-developers); [Metaview [V]](https://www.metaview.ai/resources/blog/vibe-coding-competency)
- Suggested self-check: re-read every file "like you're reviewing someone else's pull request." Be able to explain each major file, three technical decisions, and how you'd add a significant feature. "One well-understood project beats five vibe-coded apps." — [SlateGit [V]](https://slategit.com/blog/vibe-coded-projects-on-portfolio-authenticity-check); [Underdog.io [V]](https://underdog.io/blog/vibe-coding-interviews-for-engineers)
- A vibe-coded project is acceptable on a résumé if it works, you can explain the code, and there's proof (repo, live link, users). Disclosure isn't strictly required, but interviewers will ask how you built it, so hiding it is risky. — [MatchResume [V]](https://matchresume.ai/career-hub/topic/what-to-include/vibe-coding-resume)
- Tool names alone carry little weight. Show how you used them: verification through tests, evals or review; pairing each tool with its use (e.g. autocomplete vs agentic refactoring with Claude Code). "Vibe coding" as a label can read as unreviewed code. — [Underdog.io [V]](https://underdog.io/blog/agentic-ai-development-on-your-resume); [CoreCV [V]](https://blog.corecv.ai/ai-projects-resume/)
- One hiring-manager guide reportedly scores candidates on verification, prompt quality, ownership and orchestration. — [Metaview [V]](https://www.metaview.ai/resources/blog/vibe-coding-competency)
- Monster: the share of résumés listing at least one AI term rose from 3.4% (2023) to 12.8% (2025). The 2023 figure is stated inconsistently (3.7%) elsewhere in the report. — [Monster [V]](https://www.monster.com/career-advice/research/ai-resume-trends-report)

### Inferences
- Recommended framing: name the AI tool as part of the stack or method, not as the author. Put the weight on what you decided and verified. Examples of the pattern (illustrative, not from a source):
  - "Built X in TypeScript/Postgres using Claude Code for agentic implementation; wrote 120 integration tests and a CI gate that caught N regressions in AI-generated changes."
  - "Designed the eval harness (200 labeled cases) used to compare prompt and model variants; raised extraction accuracy from 71% to 89%."
- Avoid "vibe-coded" or "AI-generated" as descriptors. Also avoid hiding AI use, since GitHub commit trailers like "Co-Authored-By: Claude" are visible in the repo, and Canva and Meta-style rounds will reveal fluency or its absence anyway.
- Interview prep: be ready to (a) whiteboard the architecture, (b) explain any file, (c) say which AI suggestions you rejected and why, (d) extend the project live with or without AI.
- For roles that emphasize AI fluency (AI startups, Canva-like orgs), a skills line such as "AI-assisted development: Claude Code, Cursor, Copilot (agentic workflows, test-gated)" is a positive signal. For conservative employers (banks, some consulting), keep the AI mention to project descriptions.

### Gaps
- I found no representative survey of hiring managers that specifically measures how they rate projects built with AI coding assistants. The evidence is company policy (Canva, Meta) plus practitioner and vendor blogs.
- The New Stack's "How AI changes developer portfolios" returned 403, so its quotes weren't captured.
- I found no published guidance from Google, Amazon or Microsoft recruiting on disclosing AI-assisted side projects.

## What reads as AI-generated résumé filler in 2025–2026 and how it affects screening

### Takeaway
Recruiters mostly reject generic résumés, not AI-assisted ones. Tells include the verbs "spearheaded," "leveraged," "orchestrated," "honed" and "streamlined" used repeatedly, em dashes, buzzword adjectives, uniform bullet length and structure, and polish without named tools or numbers. Survey figures on detection and rejection come mostly from vendors and vary widely.

### Cited Findings
- Simplify, measuring first-role descriptions on résumés built in its tool (n = 857 in 2023; 26,674 in 2024; 59,412 in 2025; 23,445 in 2026 YTD): the share using at least one of five AI-favorite verbs rose from 32.2% (2023) to 52.0% (2025). Em dashes rose from 0.0% to 2.7% (2026). Other tells are uniform 14–18-word bullets with the same grammar, buzzword adjectives, and "polish without specifics," which it calls the costliest tell. No recruiter-side detector is in common use, and existing detectors are unreliable. — [Simplify [V]](https://simplify.jobs/blog/can-recruiters-tell-if-ai-wrote-your-resume)
- One use of such a verb means little. The tell is when "four consecutive bullets open with them." — [Enhancv [V]](https://enhancv.com/blog/signs-of-ai-generated-resume/)
- TopResume/Pollfish (600 US hiring managers, May 15–16, 2025): 19.6% would reject a candidate with an AI-generated résumé or cover letter, and another ~20% see heavy AI reliance as a red flag. 52% find AI acceptable for proofreading or drafting. Only 33.5% correctly identified the AI-written résumé in a four-résumé test. — [TopResume [V]](https://topresume.com/career-advice/ai-in-hiring-survey)
- CV Genius survey (via Black Enterprise): 74% of hiring managers say they can spot AI use and 80% dislike AI-generated résumés and cover letters. — [Black Enterprise](https://www.blackenterprise.com/hiring-managers-reject-ai-generated-job-applications/amp/) (survey by CV Genius [V])
- Greenhouse (2026, reported in search summary): 90% of US employers believe they may have rejected real candidates whose applications looked fake or AI-generated. — reported via search; primary not opened ([Fast Company](https://fastcompany.com/91651591/w_32))
- Dice (Leslie Stevens-Huffman, Jan 8, 2026), quoting Paula Mathias-Fryer (SLO Partners) and Nicole Gable (LHH): tells are buzzwords that "may or may not make sense," generic claims without a story, and accomplishments without context. Don't paste AI text directly. Write your own draft, then use AI to refine and find keywords. — [Dice](https://www.dice.com/career-advice/how-to-keep-an-ai-resume-from-hurting-your-job-hunt)
- Kickresume (n = 1,004 job seekers and HR): 44% of HR respondents say they easily spot AI use in a CV, and 45% say sometimes. — [Kickresume [V]](https://kickresume.com/en/press/resume-writers-survey/)

### Inferences
- Detection claims (74%) conflict with measured detection (33.5% in TopResume's test). Recruiters think they can spot AI more than they can, but generic writing still gets penalized as low signal whatever its origin.
- Practical rules for a tool-generated, tailored résumé: no em dashes; cap each AI-favorite verb at one use and prefer plain verbs (built, shipped, cut, wrote, designed, measured); every bullet names at least one concrete artifact (tool, dataset, number); vary bullet length and structure; no adjectives describing yourself.

### Gaps
- Most detection and rejection statistics are vendor-commissioned with small or unclear samples. No independent academic study of recruiter AI-detection accuracy was found.

## Differences in bullet emphasis: SWE vs data/ML vs business/ops/consulting

### Takeaway
SWE bullets should stress what you built and its technical scale or quality (architecture, performance, reliability, tests, users). Data/ML bullets should pair data scale with model or business outcomes against a baseline, plus deployment or monitoring. Consulting and business bullets should stress leadership, problem-solving and quantified business impact, with less tool detail.

### Cited Findings
- SWE: Tech Interview Handbook focuses on accomplishments with quantified outcomes, a separate projects section with "at least 2 projects" linked to GitHub, and skills grouped by languages, frameworks and databases. — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- McDowell encourages candidates without experience to build apps ("iPhone apps, web apps, whatever") as evidence. — [Exponent [V]](https://www.tryexponent.com/blog/software-engineering-resume-checklist)
- Data/ML: state dataset size, request volume, number of features and the scale you operated at. — [Jobscan [V]](https://www.jobscan.co/resume-examples/computer-engineering/machine-learning-resume). Pair data scale with business outcome. — [Enhancv [V]](https://enhancv.com/resume-examples/data-science-intern/). Show deployment and monitoring, impact on KPIs (revenue, growth, retention), and name tools such as Docker, PyTorch and AWS in context. — [UB [U]](https://careerdesignstudio.buffalo.edu/blog/2025/10/28/ml-engineer-resume-guide-and-templates/)
- Consulting: quantify results "using numbers and metrics whenever possible." — [Management Consulted [V]](https://managementconsulted.com/bcg-resume). Show action, impact, scale and results; remove anything vague or inflated. — [MyConsultingCoach [V]](https://www.myconsultingcoach.com/consulting-resume)
- MBB recruiters look for leadership roles (e.g. student body president, club leadership). — [Leland [V]](https://www.joinleland.com/library/a/five-things-mbb-recruiters-will-be-looking-for-on-your-resume); [CaseBasix [V]](https://www.casebasix.com/pages/undergraduate-clubs-consulting-resume)
- One McKinsey-focused guide suggests spreading bullets evenly across McKinsey's traits: problem-solving, personal impact, entrepreneurial drive and leadership. — [Management Consulted [V]](https://managementconsulted.com/?p=222324)
- Typical consulting sections are Education, Professional Experience, Leadership, and Personal/Interests. BCG and Bain recruiters (via GMAC, May 2025) warn that unrelated information clutters the résumé. — [Management Consulted [V]](https://managementconsulted.com/?p=94860); [GMAC](https://www.gmac.com/resources/learners/business-careers/career-planning/bcg-bain-recruiters-resume-mistakes)

### Inferences
- For a CS student applying to business, ops or consulting, the same project can be reframed. Example: "Built a Python pricing model…" becomes "Identified $X / N-hour weekly savings for [user group] by modeling…, presented to [stakeholders]." Leadership (club roles, team lead on a group project, organizing) earns its own section.
- Tool and stack detail should shrink for consulting and grow for SWE and ML. The base résumé should store both framings for each project so the tailoring step can choose between them.

### Gaps
- I could not retrieve McKinsey's own careers page (it timed out), and I found no official BCG, Bain or Deloitte résumé guidance. The consulting findings come from prep-company sources with commercial interests, though they agree with each other.
- I found no source specifically on bullets for ops or business-analyst internships at tech companies, as distinct from consulting.
