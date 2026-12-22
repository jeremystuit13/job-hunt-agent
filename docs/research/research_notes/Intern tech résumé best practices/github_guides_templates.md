# Open-source résumé guides and templates for SWE students (GitHub and community), checked 2026-12-20

Star counts were taken with `gh api repos/<owner>/<repo>` on 2026-12-20. Reddit (r/cscareerquestions wiki) could not be fetched directly: reddit.com blocks the fetcher and a mirror fetch was denied. Its content below comes only from search-result snippets and is marked as such.

## Q1. Which resources are most starred and most cited?

### Takeaway
The Tech Interview Handbook (144k stars) is the most-starred *guide*. Jake's Resume (2.8k stars, archived August 2024, built on sb2nov/resume at 7.1k) is the most-cited *template* for CS students: university CS clubs name it directly. Awesome-CV (29k) and the builders (Reactive Resume 47k, RenderCV 18k, OpenResume 9k) have more stars, but they are tools, not student-specific advice.

### Cited Findings
- Star counts and last push dates, checked 2026-12-20 with `gh api`:
  - yangshun/tech-interview-handbook: 144,024 stars, last pushed 2026-12-19 — [GitHub](https://github.com/yangshun/tech-interview-handbook)
  - reactive-resume/reactive-resume: 46,728 stars (builder) — [GitHub](https://github.com/AmruthPillai/Reactive-Resume)
  - posquit0/Awesome-CV: 29,144 stars (LaTeX, styled with a colored header, often used two-column) — [GitHub](https://github.com/posquit0/Awesome-CV)
  - rendercv/rendercv: 18,158 stars (YAML to PDF builder "for academics and engineers") — [GitHub](https://github.com/rendercv/rendercv)
  - xitanggg/open-resume: 9,025 stars (builder plus ATS parser) — [GitHub](https://github.com/xitanggg/open-resume)
  - sb2nov/resume: 7,105 stars — [GitHub](https://github.com/sb2nov/resume)
  - jakegut/resume: 2,830 stars, last pushed 2024-08-10 — [GitHub](https://github.com/jakegut/resume)
  - dnl-blkv/mcdowell-cv: 2,722 stars — [GitHub](https://github.com/dnl-blkv/mcdowell-cv)
  - jsonresume/resume-schema: 2,385 stars — [GitHub](https://github.com/jsonresume/resume-schema)
- jakegut/resume is MIT-licensed and "Based off of sb2nov/resume". The owner archived it (read-only) on August 15, 2024. Its Overleaf version is labelled "(Not updated)". — [jakegut/resume](https://github.com/jakegut/resume); [Overleaf: Jake's Resume](https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs)
- sb2nov/resume describes itself as "A single-page, one-column resume for software developers". Its three main sections are education, experience and projects. The author made it because most other templates "either focus on two columns, or are multiple pages long". — [sb2nov/resume README](https://github.com/sb2nov/resume)
- The Rutgers CS student club (USACS) recommends Jake's Resume Template (Overleaf) or the UNC CS templates — [USACS Rutgers](https://usacs.cs.rutgers.edu/resources/career/resume)
- A Penn State CS student guide also recommends Jake's as clean and easy to modify. Commentary calls it the go-to for tech roles. These are secondary sources, seen only in search snippets. — [PSU CS guide](https://cdarlington-dev.github.io/psu-cs-guide/resume.html); [airesume.guru comparison](https://airesume.guru/blog/harvard-vs-jakes-resume-template)
- A GitHub search for "resume" sorted by stars now puts AI job-search agents at the top: career-ops-hq/career-ops (89.5k) and ai-job-search-dev/ai-job-search (76.6k). These are tailoring tools, not formatting guides. — [GitHub search](https://github.com/search?q=resume&type=repositories&s=stars)
- Gergely Orosz (The Pragmatic Engineer) offers a free Google Docs and Word template that has had more than 6,500 downloads. He says "the content matters more than the template". It ties to his book *The Tech Resume Inside Out*, which ByteByteGo also hosts as a course. — [Pragmatic Engineer template](https://blog.pragmaticengineer.com/the-pragmatic-engineers-resume-template/); [ByteByteGo course](https://bytebytego.com/courses/tech-resume/p0-c2-introduction)

### Inferences
- In practice, the student consensus template is Jake's/sb2nov: one column, LaTeX, with Education → Experience → Projects → Technical Skills. It is archived but stable, and forks and Word/Docs ports exist.
- Awesome-CV's star count reflects its looks, not hiring advice for students.

### Gaps
- The r/cscareerquestions wiki text could not be fetched (see note at top).
- I could not find a maintained "awesome-resume" list with large star counts. I did not verify one, so none is cited.

## Q2. What concrete rules does each resource give?

### Takeaway
The guides agree on one page, a single column, a text-based PDF, reverse chronological order, education first for students, quantified action-verb bullets, linked projects, grouped skills and a 3.5 GPA cutoff. The newer Tech Interview Handbook page adds a professional summary and recommends Word/Docs over design tools.

### Cited Findings
**Tech Interview Handbook (techinterviewhandbook.org/resume, current version):**
- Length: "Use only 1 page for your resume." — [TIH](https://www.techinterviewhandbook.org/resume/)
- Tools: build it in Word or Google Docs and submit a PDF so the text can be highlighted. Don't use Photoshop, design tools or online builders. — [TIH](https://www.techinterviewhandbook.org/resume/)
- Layout: narrow margins of 0.5" on each side; no headers or footers, so everything sits in the body; use "|" or tabs as dividers; no symbols in headings — [TIH](https://www.techinterviewhandbook.org/resume/)
- Fonts: Arial, Calibri or Garamond, 10 pt minimum. Unusual fonts "may turn letters into unreadable characters". — [TIH](https://www.techinterviewhandbook.org/resume/)
- Order: Professional summary (headline as title) → Contact → Skills → Work Experience → Education → Projects → optional Awards/Certifications. Education moves to the top if you are still in school or have under 3 years of experience. — [TIH](https://www.techinterviewhandbook.org/resume/)
- Summary: under 50 words, active voice, opening with the role noun ("Software Engineer"); headline under 10 words — [TIH](https://www.techinterviewhandbook.org/resume/)
- Contact: name, personal phone, city/state/zip, personal email, LinkedIn. GitHub, personal site and competitive-coding profiles are good to have. Never a work phone or work email. — [TIH](https://www.techinterviewhandbook.org/resume/)
- Skills format: "[Skill summary] : [skills separated by |]", covering languages, frameworks and databases — [TIH](https://www.techinterviewhandbook.org/resume/)
- Experience: reverse chronological. Header is "Company, Location | Title | MM/YYYY–MM/YYYY". Bullets follow "[Accomplishment summary] : [Action] that resulted in [quantifiable outcome]". — [TIH](https://www.techinterviewhandbook.org/resume/)
- Education: degree and (expected) graduation year, school and location, GPA, key achievements. List GPA only if it is above 3.50/4.00. — [TIH](https://www.techinterviewhandbook.org/resume/)
- Projects: at least two, each name linked to GitHub or a live demo — [TIH](https://www.techinterviewhandbook.org/resume/)
- Awards: "[Year] | [Quantification] | [Competition]", relevant items only — [TIH](https://www.techinterviewhandbook.org/resume/)
- The page does not address objectives, photos, references or soft-skill lists — [TIH](https://www.techinterviewhandbook.org/resume/)

**Jake's Resume (resume.tex source, read via `gh api`):**
- `\documentclass[letterpaper,11pt]{article}` with `fullpage`. Margins are widened by `\addtolength{\oddsidemargin}{-0.5in}`, `\textwidth +1in`, `\topmargin -.5in` and `\textheight +1.0in`, which gives roughly 0.5" margins. Default font is Computer Modern; alternatives (Fira Sans, Roboto, Noto Sans, Source Sans Pro, Charter) are commented out. — [jakegut/resume resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex)
- Sections in order: Education → Experience → Projects → Technical Skills. Entries use right-aligned dates and locations (`tabular*`). — [resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex)
- ATS-related: it includes `\input{glyphtounicode}` and `\pdfgentounicode=1`, which map glyphs to Unicode so PDF text extracts correctly. It loads hyperref with `hidelinks`. — [resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex)

**USACS Rutgers (student CS club, current):**
- One page; a simple black-and-white template, because ATS "parse some templates poorly"; one consistent font and consistent spacing — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Order: education, relevant experience, projects, leadership, skills. Put whatever best shows your ability first. — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Header: name, LinkedIn, GitHub, personal email, phone. Omit home address. — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Coursework: only courses relevant to the job; prefixes like "Intro to" can be dropped. GPA only if above 3.5. — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Bullets: start with an action verb, include metrics, follow Google's XYZ formula without getting wordy, and run each bullet past the halfway point of the line. Bold the key tools that appear in the job description. — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Projects: tech stack, what it is, why you built it, the technical problems solved and its impact (e.g. users). Skills are grouped by category (AI/ML, Full Stack, Infra). — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Keep a master document and role-specific versions (AI/ML, Backend, Frontend, Full Stack, general). Save old versions. — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)

**Gergely Orosz (freeCodeCamp article; template):**
- Use a plain top-to-bottom template with the most relevant parts first. Use bold and whitespace sparingly. — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)
- Bullets: "Accomplished {impact} as measured by {number} by doing {specific contribution}". Use active verbs and write achievements, not duties. — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)
- Tailor from a master résumé: "Be ruthless in removing things that don't help convey why you are a good fit." Reorder skills to match the role. — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)
- Linked projects need a clean README. Link one or two specific articles rather than a blog homepage. — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)

**r/cscareerquestions Resume FAQ (search snippet only):**
- One page if you have under 10 years of experience; the advice targets US résumés; read the FAQ before posting to the weekly résumé thread — [search result referencing faq_resumes mirror](https://lr.eu.psf.lt/r/cscareerquestions/wiki/faq_resumes) (not fetched; unverified)

### Inferences
- A student base that follows the consensus: one page, one column, roughly 0.5" margins, 10–11 pt, a standard font, Education → Experience → Projects → Skills (Jake's order), GPA only if ≥3.5, relevant coursework only.

### Gaps
- Georgia Tech's 2026 CS Résumé Guide PDF was downloaded, but no PDF text tool was installed (`pdftotext`/`pdftoppm` missing), so it was not read: [GT CS Resume Guide 2026](https://www.cc.gatech.edu/sites/default/files/documents/2026/GT%20CS%20Resume%20Guide%20compressed_1.pdf)
- The rules in Orosz's book and the ByteByteGo chapters are paywalled; only the chapter list is visible — [ByteByteGo](https://bytebytego.com/courses/tech-resume/p0-c2-introduction)

## Q3. Which typography and layout choices keep ATS parsing clean (LaTeX extraction issues)?

### Takeaway
Single-column LaTeX, the Jake's or sb2nov style, extracts well when glyph-to-Unicode mapping is on and there are no icon fonts. Two-column or sidebar templates such as Awesome-CV variants, AltaCV and Deedy risk scrambled reading order. Check by running `pdftotext` on the final PDF.

### Cited Findings
- Jake's template already sets `\input{glyphtounicode}` and `\pdfgentounicode=1` — [resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex)
- pdfTeX typesets fi, fl, ff, ffi and ffl as single glyphs, and some extractors emit one special character, which breaks keywords like "financial". Fixes: T1 fontenc + lmodern + the `cmap` package, or `\DisableLigatures` (microtype), or `Ligatures=NoCommon` (fontspec). The source is a vendor blog (ATS Verification) based on its own parser, not an independent test. — [atsverification.com](https://atsverification.com/blog/latex-resume-ats-friendly/)
- The same source: FontAwesome icons (e.g. `\faEnvelope`) extract as stray glyphs glued to contact details and can break contact detection, so use plain labels instead. Two-column templates (AltaCV, Deedy, Awesome-CV sidebar variants) are read one column at a time, so skills can land in the middle of work history and dates can separate from jobs. Jake's, moderncv and plain article "parse close to perfectly"; Jake's needs only the ligature fix and no icons. Skills in tables are a common problem. — [atsverification.com](https://atsverification.com/blog/latex-resume-ats-friendly/)
- Verification: `pdftotext resume.pdf - | head -40`. Check that the name comes first, contacts are clean and dates sit beside titles. Another project suggests `pdffonts` should show "emb yes / uni yes" for every font. — [atsverification.com](https://atsverification.com/blog/latex-resume-ats-friendly/); [search summary of c-sharpcorner ATS check article](https://www.c-sharpcorner.com/article/check-your-resume-pdf-for-ats-parsing-problems-in-about-40-lines-of-python)
- OpenResume's parser supports single-column English résumés only. It detects section headings as lines that are **bold and ALL-CAPS**, or that match keywords such as "Education" or "Experience". Using bold+caps elsewhere "is likely to confuse" it. It separates subsections by larger vertical gaps. Name and email should parse "at the very least". — [OpenResume parser](https://www.open-resume.com/resume-parser)
- TIH: put nothing in headers or footers, use no symbols in headings, use standard fonts so letters don't become unreadable characters, and check readability by pasting the text into a plain text file — [TIH](https://www.techinterviewhandbook.org/resume/)
- CTAN now has `atsresume`, a LaTeX class whose PDF text comes out complete and in reading order (search snippet; not read in depth) — [CTAN atsresume](https://ctan.org/pkg/atsresume)

### Inferences
- If the base is Jake's-derived LaTeX: keep glyphtounicode, add `\usepackage[T1]{fontenc}` and `cmap`, or disable ligatures; remove any FontAwesome icons from forks; keep standard heading names. Check the output with pdftotext/pdffonts. On macOS this needs `brew install poppler`, which is not installed on this machine.

### Gaps
- I found no independent, published Workday/Greenhouse/Lever parse test of Jake's template. The evidence is vendor blogs and template authors.

## Q4. Where do the guides disagree, and why?

### Takeaway
They disagree on: whether to include a summary, where Skills goes, LaTeX vs Word/Docs, how much coursework to list, the GPA threshold, and two pages vs one. For students, most say no summary, education first, one page and GPA at 3.5 or above (3.0 is the floor some schools give).

### Cited Findings
- **Summary.** TIH's current page puts a professional summary under 50 words first — [TIH](https://www.techinterviewhandbook.org/resume/). Jake's/sb2nov and USACS have no summary section — [resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex); [USACS](https://usacs.cs.rutgers.edu/resources/career/resume). University guides surfaced by search say an objective wastes space on a one-page undergraduate résumé, or call it optional and better placed in the cover letter (search snippets) — [UMass CICS checklist](https://www.cics.umass.edu/resume-checklist); [UML Resume FAQs](https://career.uml.edu/blog/2023/09/18/resume-faqs/)
- **Skills placement.** TIH puts Skills near the top, right after Contact — [TIH](https://www.techinterviewhandbook.org/resume/). Jake's puts Technical Skills last — [resume.tex](https://github.com/jakegut/resume/blob/master/resume.tex). USACS puts skills last but says to order by importance — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume). Orosz says to list technologies inside each experience entry — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)
- **Tooling.** TIH says to use Word or Google Docs and avoid builders and design tools — [TIH](https://www.techinterviewhandbook.org/resume/). Student clubs recommend LaTeX/Overleaf (Jake's) — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume). Orosz ships Docs and Word — [Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pragmatic-engineers-resume-template/)
- **GPA threshold.** TIH and USACS say above 3.5 — [TIH](https://www.techinterviewhandbook.org/resume/); [USACS](https://usacs.cs.rutgers.edu/resources/career/resume). Some university guides say omit it under 3.0 and list it optionally between 3.0 and 3.4. If an internship has a minimum-GPA requirement, you must list it. (Search snippets.) — [UMass CICS](https://www.cics.umass.edu/resume-checklist); [UML](https://career.uml.edu/blog/2023/09/18/resume-faqs/)
- **Coursework.** USACS says relevant courses only — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume). University guides call it important for internships, to be replaced over time by projects and experience (snippet) — [UML](https://career.uml.edu/blog/2023/09/18/resume-faqs/). TIH does not mention coursework — [TIH](https://www.techinterviewhandbook.org/resume/)
- **Length.** Every student source says one page — [TIH](https://www.techinterviewhandbook.org/resume/); [USACS](https://usacs.cs.rutgers.edu/resources/career/resume); [sb2nov](https://github.com/sb2nov/resume). The only dissent is about experienced candidates (a commenter in search results) — [dev.to comment](https://dev.to/allison/comment/a6ld)
- **Template sameness.** Jake's is so common that it is the default answer on forums like Blind. Several sources argue that tailoring the content matters more than the template — [Blind thread](https://www.teamblind.com/post/resume-for-big-tech-swemle-internships-o685jj3d); [Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pragmatic-engineers-resume-template/)

### Inferences
- Student consensus: no summary in the base (a one-line tailored headline at most, if a role-switch needs framing), Education on top, Skills either second or last (pick one and keep it consistent), one page.

### Gaps
- Why TIH added a professional-summary-first order is not explained on the page. I could not date the change.

## Q5. What common intern résumé mistakes do these communities flag?

### Takeaway
The repeated mistakes are: duty-style or vague bullets with no numbers, fancy or multi-column templates, an untailored generic résumé, irrelevant coursework, too much bold, links with no context or no README, keyword stuffing, and leftover template or sample data.

### Cited Findings
- Few or no numbers; vague claims like "widely adopted"; heavy bolding; links with no context; pretty templates that hurt readability — [freeCodeCamp/Orosz](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/)
- People forgot to replace the sample email in the template and received interview invites meant for it — [Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pragmatic-engineers-resume-template/)
- Wordy bullets; bullets without metrics; fancy formatting that ATS misreads; one generic résumé; irrelevant coursework; overwriting old versions — [USACS](https://usacs.cs.rutgers.edu/resources/career/resume)
- Don't keyword-stuff. Mirror the job description's wording. Spell out abbreviations alongside the short form (e.g. "Amazon Web Services (AWS)"). Don't apply to several roles at the same company. Fill in application form fields carefully, because the parsed fields may be all a recruiter sees. — [TIH](https://www.techinterviewhandbook.org/resume/)
- Recruiters spend about 8 seconds on a first pass, so put the strongest qualifications in the top half (university guide via search snippet) — [UMass CICS](https://www.cics.umass.edu/resume-checklist)
- Using bold ALL-CAPS for anything other than section headings can confuse parsers — [OpenResume parser](https://www.open-resume.com/resume-parser)

### Inferences
- For a project-heavy student résumé: every project needs a working link, a clean README, a stack line and at least one quantified outcome (users, latency, accuracy, data volume). Projects that do not exist yet should not be linked until the repos are real.

### Gaps
- Could not get the r/cscareerquestions weekly résumé thread's recurring critiques directly (Reddit blocked). A Hacker News thread on Jake's template specifically was not found.
