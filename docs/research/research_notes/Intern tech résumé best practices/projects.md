# Personal projects on a CS student's résumé for tech internships (2025–2026)

Scope: CS undergrad (grad May 2028) applying to Summer 2027 internships in SWE, data/AI/ML, business/ops/consulting, plus "everyday tool" projects. US market. Almost all sources here are practitioner blogs, career guides and forum posts, not controlled studies. Treat them as informed opinion unless marked otherwise. Each claim is tagged [Anecdotal], [Practitioner opinion] or [Data/survey] where the distinction matters.

## 1. What makes a project impressive vs filler (and why tutorial clones fail)

### Takeaway
The consistent signal is **external validation visible at a glance**: real users or visitors, stars/downloads, a competition placement, or press/talk exposure, plus technical depth that holds up to about 10 minutes of interview questioning. Todo, weather, recipe and basic CRUD apps, course capstones and Titanic/Iris/MNIST notebooks read as "I followed the tutorial." Reviewers have seen hundreds, so these projects tell them nothing about how you think.

### Cited Findings
- A Microsoft SWE II writing for CodePath (Aug 2024) says a project stands out when it carries "a form of validation that's communicated on the resume." Three kinds: user/visitor numbers, competition placements, exposure (published links, demos, talks, news). [Practitioner opinion] — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- Same source, weak vs strong: "Developed a web app for fitness challenges using React, Node.js, and Firebase" is "bland and uninspiring." Adding "1,200+ monthly active users," "3rd place at SomeFitnessHacks 2024," or "5,800+ visitors | 440+ stars on GitHub" fixes it. The author credits a similar project with his Mozilla internship. [Anecdotal for the Mozilla claim] — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- Class and tutorial projects "don't help much" because reviewers have likely seen similar ones. — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- Include a project only if it fills a thin work history, shows skills your jobs don't, has real substance (adoption, depth, recognized contribution) or shows verifiable taste. Skip it if it is shallow, incomplete or abandoned, or if you "can't discuss it in detail for about 10 minutes." (updated 2026-06-30, no author) [Practitioner opinion] — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Weak projects to cut: tutorial work (course capstones, book samples) suggests "I've watched videos," not "I've engineered something." Generic demos such as todo, weather, recipe finder and basic CRUD signal shallowness. Unfinished repos (barebones README, no commits in ~18 months, last commit "wip"). Bare GitHub links with no description. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Signals of substance for personal projects: "a compiler, a database or storage layer with benchmarks, a deployed ML model with real users, or a system handling non-trivial scale." Also detailed READMEs or blog posts on design tradeoffs. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Titanic, Iris, house prices and MNIST "say: I followed the tutorials." Code without reasoning and accuracy without a decision or stakeholder leave reviewers unable to judge the candidate (Vinod Chugani, June 2026). — [Statology](https://www.statology.org/what-titanic-iris-and-house-prices-say-about-your-portfolio/)
- A project solving a real problem beats a generic app such as an alarm clock. [Practitioner opinion] — [Coderbyte via DEV](https://dev.to/coderbyte/how-to-build-a-side-project-that-will-impress-future-employers-nl2)
- A HackerNoon author who identifies as a hiring manager says how you describe a project on the résumé matters more than the project itself. [Practitioner opinion] — [HackerNoon](https://www.hackernoon.com/do-hiring-managers-value-side-projects-fi103wrs)
- Projects should match the target team. A compiler-heavy candidate may struggle for an ML role. [Practitioner opinion] — [API Ninjas blog](https://api-ninjas.com/blog/side-project-to-software-engineering-internship)

### Inferences
- For a 25–40 idea pool, each idea needs a built-in path to a validation number (users, stars, downloads, a placement, a published write-up), not only a feature list. A project with no plausible way to get users or recognition should be ranked lower.
- "Everyday tool" projects are strongest when other people actually use them (classmates, a club, a subreddit), because that turns a personal utility into a user-count bullet.
- Pick ideas the candidate can defend for 10+ minutes. That matters even more if AI tools wrote much of the code (see section 4).

### Gaps
- No controlled study found comparing callback rates for different project types. All of the evidence is practitioner opinion.

## 2. Differences by track: SWE vs data/ML vs business/ops/consulting

### Takeaway
SWE reviewers want deployed, tested systems with some depth: architecture, scale, performance, benchmarks. Data/ML reviewers want self-sourced, messy data, end-to-end pipelines (ingest → clean → model → deploy/dashboard), task-appropriate evaluation and a closing business recommendation. Consulting/business recruiters want structured analysis with quantified business impact, dashboards, case competitions and real-client or club consulting work.

### Cited Findings
**SWE**
- Employers now expect juniors to understand "architecture, system design, deployment, and automated testing" and to think from a product perspective. These are prerequisites, not on-the-job training (recruiter Twinkle Joshi, LeadDev, Oct 28 2025). — [LeadDev](https://leaddev.com/hiring/what-happens-when-learn-code-fails-generation)
- Recruiter Pankaj Khurana: clients now want candidates who show "side projects and have GitHub repositories," and "You have to have something extra before the employer is even interested in an interview." — [LeadDev](https://leaddev.com/hiring/what-happens-when-learn-code-fails-generation)
- Demos without tests, error handling or security basics read as prototypes, not engineering. [Practitioner opinion, job-board content] — [goodvibecode](https://www.goodvibecode.com/vibecoding/can-vibe-coders-get-a-job)
- Strong new-grad example: a collaborative Markdown editor with peer-to-peer sync, 1.4k stars, 800+ active users, featured on Hacker News, plus a multi-part design write-up series. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)

**Data / AI / ML**
- Five portfolio mistakes (Nate Rosidi, KDnuggets, Sep 10 2025): (1) projects you don't care about (Titanic/Iris/MNIST); (2) using the easiest clean CSV instead of APIs, government data or scraped sources; (3) Kaggle-style single-metric focus ("Accuracy in itself isn't a goal"); (4) notebooks only, not workflows; fix by building end-to-end and adding Streamlit/Flask/Power BI so others can use it; (5) ending at a model rather than a recommendation. — [KDnuggets](https://www.kdnuggets.com/5-portfolio-mistakes-that-keep-data-scientists-from-getting-hired)
- KDnuggets' model project: city energy-demand forecasting combining U.S. EIA data, the NOAA Weather API and holiday calendars, with lag, weather and calendar features, an ARIMA/Prophet baseline, then XGBoost/LSTM, evaluated by RMSE/MAE, deployed as a forecast-vs-actual dashboard with what-if scenarios, and ending in a cost-saving recommendation. Suggested data: data.gov, EU Open Data, UCI, World Bank, Awesome Public Datasets. APIs: NOAA, Alpha Vantage, Spotify, Yelp. — [KDnuggets](https://www.kdnuggets.com/5-portfolio-mistakes-that-keep-data-scientists-from-getting-hired)
- Include at least one self-sourced project: your own data, your own question. Justify each modeling decision in one sentence, document what failed, and close with an action. — [Statology](https://www.statology.org/what-titanic-iris-and-house-prices-say-about-your-portfolio/)
- Accuracy on imbalanced data is meaningless, so use precision/recall/F1/AUC. The README is often the only thing hiring managers read. Deployed tools let reviewers interact without installing anything. [Practitioner opinion; aggregated from search snippets of DataCamp/DEV/TDS pages, not individually verified] — [DataCamp](https://www.datacamp.com/blog/how-to-build-a-great-data-science-portfolio-with-examples); [DEV](https://dev.to/iwtlp/data-science-portfolio-projects-that-are-not-toy-notebooks-1742)
- AI engineers are among the most in-demand archetypes in late-2025 hiring data. [Data from Orosz's hiring-manager input, not student-specific] — [Pragmatic Engineer, tech jobs market 2025 pt 3](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-2025-part-3)
- Tutorial ML projects such as MNIST classifiers, Titanic models and plain "chatbot wrappers" are said to fail screening because they signal instruction-following. [Practitioner opinion, multiple blogs] — [myengineeringpath GenAI guide](https://myengineeringpath.dev/genai-engineer/portfolio-guide/); [MentorCruise](https://mentorcruise.com/blog/career-roadmap-how-to-build-an-ai-portfolio-that-gets-you-hired/)
- GenAI portfolios should include a "what I'd do differently / known limitations" section and explain why this approach was chosen over alternatives. — [myengineeringpath](https://myengineeringpath.dev/genai-engineer/portfolio-guide/)

**Business / ops / consulting**
- Big-3 consulting intern guide (Extern, June 18 2025): firms value quantitative coursework and tools (Excel, SQL, Python, data viz) "because many projects depend on data-driven insights." Also academic projects that used data to make recommendations, student consulting-club work that mirrors real engagements, case competitions (structured problem-solving under pressure), and quantified bullets (budget managed, cost savings achieved). — [Extern](https://www.extern.com/post/consulting-internship-mckinsey-bain-bcg-guide-2025)
- Sample student résumés from career centers put case competitions and consulting projects in their own section and pair each with team size, client context and a measurable outcome. Examples: leading an analytics team in a Mall of America case competition (Carlson School guide), leading a team of 3 on a healthcare case challenge (Northwestern sample), and "Additional Consulting Projects" sections (JHU Carey). [Illustrative samples] — [Carlson GBCC guide](https://pub.umn.edu/csom/Carlson-School-GBCC-Career-Guide/files/basic-html/page51.html); [Northwestern sample](https://www.northwestern.edu/careers/images/sample-resume-2.25.pdf); [JHU Carey consulting sample](https://carey.jhu.edu/sites/default/files/2020-06/Consulting_Resume_Sample.pdf)
- KDnuggets' "frame around business value" advice also applies here, e.g. showing how a 10% churn reduction could save $2M/year. — [KDnuggets](https://www.kdnuggets.com/5-portfolio-mistakes-that-keep-data-scientists-from-getting-hired)

### Inferences
- Business/ops pool ideas should look like a consulting engagement: a real (even small) client such as a local business, campus org or family business, a question, an analysis, a dashboard or automation, and a dollar or hours-saved figure.
- One project can serve two tracks if framed differently. Example: an ingest pipeline plus forecast plus dashboard can be an SWE bullet (architecture, tests, deploy), an ML bullet (evaluation) or a consulting bullet (recommendation, $ impact). This suits a tailoring pool well.

### Gaps
- No primary source from a consulting recruiter specifically on *technical side projects* (vs case comps/clubs) for CS students targeting consulting. Recommendations above are adapted from general consulting guides.
- No ops-specific (supply chain/BizOps) project guidance found.

## 3. How many projects, space, links (GitHub/demo/GIF), click-through, README

### Takeaway
List 2–3 projects (up to 4 for students with little experience) with 1–3 bullets each, one page total. Hyperlink project names to GitHub/live demo, but write each bullet so it persuades without a click, because reviewers often don't click. If they do, the README has to do the work.

### Cited Findings
- Tech Interview Handbook: "Include at least 2 projects you have contributed to, outlining your key contributions." Link each project name to GitHub or wherever it can be viewed. Projects go after Experience and Education. Education goes first while in school. One page. — [Tech Interview Handbook](https://www.techinterviewhandbook.org/resume/)
- New grads: separate Projects section, 2–3 projects, 2–3 bullets each (what you built + stack, outcome/scale, adoption/write-up). — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- CodePath: 1–3 bullets per project covering a description and a form of validation. List a project under Experience only if paid. "It's unlikely that the links will be clicked by people reviewing your resume, but if they do, you want your links to wow them." — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- "Reviewers often don't follow links," so a bare GitHub URL with no description is weak. A linked repo should have a clear README (what and why), a demo or screenshots if user-facing, recent activity and a "Built with" section. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Holloway's Guide to Technical Recruiting and Hiring: GitHub is "a potentially powerful complement (or even a partial replacement)" to LinkedIn. Students and nontraditional candidates often publish projects on purpose, so their GitHub is more useful to review. Stars and published code are "powerful signals." Most working engineers lack publishable projects, so the absence shouldn't count against them. — [Holloway](https://holloway.com/g/technical-recruiting-hiring/sections/linkedin-github-and-personal-websites)
- GitHub's own README guidance: what the project does, why it's useful, how to get started, where to get help, and who maintains it. — [GitHub Docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- Recruiters on Blind: a recruiter "may be curious and click the link, but it depends." The résumé should give them a reason to open it. [Anecdotal] — [Blind](https://www.teamblind.com/post/do-recruiters-or-hiring-managers-check-github-sfrfrpxj); [Blind](https://www.teamblind.com/post/use-of-resume-after-recruiter-resume-screening-phase-01fdreed)
- A widely repeated stat ("78% of engineering managers review portfolios before résumés, 4.7 min median" from a "2025 survey of 400 EMs") has **no traceable primary source**. Do not cite it. — flagged via [vibecoder.me](https://blog.vibecoder.me/portfolio-with-ai-assisted-projects)

### Inferences
- With roughly 3 slots on the résumé, the pool needs many candidates so tailoring can pick the best 3 per job description. Each project should have pre-written bullet variants per track.
- Every pool project's repo needs a polished README at the top (one-line pitch, GIF/screenshot, live link, architecture diagram, tests/CI badge, design decisions and tradeoffs, results/metrics, limitations), because the README is the fallback when someone does click.

### Gaps
- **No reliable data on how often recruiters click GitHub links.** Searches turned up only blog and forum anecdotes. Academic work (e.g. the [CMU CSCW'13 study of GitHub impressions](https://www.cs.cmu.edu/~xia/resources/Documents/Marlow-cscw13.pdf)) studies how evaluators *interpret* profiles, not click rates.

## 4. The 2025–2026 shift: AI coding tools and what still differentiates

### Takeaway
Easy app generation has devalued small, quick projects, including impressive-sounding ones like a toy database or compiler with about 20 commits. What still differentiates: real users, sustained investment over time, measurable results, hard constraints (performance, scale, correctness), original data or domain knowledge, and a visible record of *your* decisions (commit history, design docs, tradeoff write-ups, tests). Using AI is accepted. Not being able to explain or debug the code is disqualifying. Competition is extreme: 1,000+ applicants per junior role is common.

### Cited Findings
- Gergely Orosz: "1,000+ candidates for a single role is not uncommon." One startup founder got 23,000 applications in 30 days for eight NYC roles. Entry-level posts can draw 300+ applications within hours. — [LeadDev, Oct 28 2025](https://leaddev.com/hiring/what-happens-when-learn-code-fails-generation)
- Orosz (Nov 2025) reports junior and new-grad hiring rebounding at scaleups and public tech companies. AI engineers and infra/SRE are in-demand archetypes. [Based on input from hiring managers] — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/tech-jobs-market-2025-part-3); hiring-manager survey context: [Pragmatic Engineer, state of tech market 2025: hiring managers](https://newsletter.pragmaticengineer.com/p/state-of-the-tech-market-in-2025-hiring-managers)
- Example of a 2025 grad keeping his résumé alive with an AI-agent side project (fantasy-football performance director), calling agents "probably the most happening thing right now in the industry." [Anecdotal] — [LeadDev](https://leaddev.com/hiring/what-happens-when-learn-code-fails-generation)
- A Netlify engineering leader quoted in The New Stack says hiring managers now need a "paper trail" of how a project was built, not just the code. [Practitioner opinion; page returned 403, quote taken from search summary, not verified first-hand] — [The New Stack](https://thenewstack.io/how-ai-changes-developer-portfolios/)
- A community post summarized by a secondary blog argues that quick vibe-coded "databases"/"compilers" with ~20 commits no longer signal much. It recommends showcase work with long-term investment, real depth and personal taste. [Anecdotal, single post] — [AGI Hunt summary](https://agihunt.info/en/e/1a260ba2fef87f61a54597666b3)
- Hiring managers want shipped products with real users, "however small." A common failure is candidates who "can't debug what the AI wrote." Suggested practice: link live product, repo and a short write-up of what the AI did vs what you decided. [Practitioner opinion, job-board content] — [goodvibecode](https://www.goodvibecode.com/vibecoding/can-vibe-coders-get-a-job)
- Generic, templated READMEs are cited as a reason reviewers close a portfolio quickly. The risk is "shipping the artifact without showing your fingerprints." [Practitioner opinion] — [DEV (pickuma), search snippet; page now 404](https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3)

### Inferences
- Pool ideas should favor things AI can't cheaply fake: (a) real users or a real client, (b) original or self-collected data, (c) measured results such as benchmarks, latency, eval scores or $/hours saved, (d) domain knowledge (e.g. something tied to SDSU, a job the candidate has held, a hobby), (e) longevity, meaning many meaningful commits over weeks plus iterative releases.
- Each built project should include a DESIGN.md or "Decisions & tradeoffs" README section, tests and CI, and a short "how I used AI tools" note. The candidate must be able to explain every component in an interview.
- AI/agent projects are in demand but crowded. Plain chatbot wrappers are a named anti-pattern. An agent project needs an eval harness, measured accuracy or cost, and a real use case.

### Gaps
- No primary, named-EM survey on how AI-built student projects are judged. The New Stack primary text couldn't be fetched (403). Evidence is mostly secondary or blog-level.

## 5. Concrete examples that got interviews/offers, and recurring strong project types

### Takeaway
Documented wins are anecdotal and cluster around projects that got traction (users, stars, press, Reddit/HN posts) or matched the employer's domain. Strong types that recur across sources: deployed tools with real users, systems-depth builds with benchmarks (database/storage, compiler, P2P sync), end-to-end data pipelines on self-sourced data with a dashboard and recommendation, deployed ML models with users and proper evaluation, and consulting-style analyses for a real client.

### Cited Findings
- CodePath author: a project with "5,800+ visitors | 440+ stars" helped land a Mozilla internship. A Capital One event entry ranked "40/450+" served as a selectivity signal. [Anecdotal] — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- r/cscareerquestions (2022): a user posted a project they cared about on Reddit and reported receiving 9 job offers/inquiries. [Anecdotal, self-reported; full thread not fetchable (403)] — [Reddit mirror](https://reddit.birdcat.cafe/r/cscareerquestions/comments/vxd8zs/i_posted_my_project_on_reddit_and_received_9_job)
- Another commenter credits a CS:GO minigames map for the internship that became a junior SE job. Skeptics in the same threads say they were never asked about side projects, and that big-tech internships tend to go to people with prior small/mid-company experience. [Anecdotal, conflicting] — [Reddit mirror (2020 thread)](https://axebps-redlib.hf.space/r/cscareerquestions/comments/j93g87/what_are_some_beginner_personal_projects_youve); [Reddit mirror](https://reddit.rtrace.io/r/cscareerquestions/comments/1cz0wqn/just_graduated_no_experience_or_internships_a/)
- A Medium/newsletter story titled "I built 7 side projects that no one cared about, the 8th one got me a FAANG offer" suggests the same pattern: traction is what mattered. [Anecdotal, content not verified] — [joblessnews](https://joblessnews.beehiiv.com/p/i-built-7-side-projects-that-no-one-cared-about-the-8th-one-got-me-a-faang-offer)
- Recurring strong types (techinterview.org): a compiler; a database/storage layer with benchmarks; a deployed ML model with real users; a system at non-trivial scale; a P2P collaborative editor with users and design write-ups; a client library for a popular DB extension. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Data example type: a multi-source forecasting pipeline (EIA + NOAA + calendars) with a dashboard and $ recommendation. — [KDnuggets](https://www.kdnuggets.com/5-portfolio-mistakes-that-keep-data-scientists-from-getting-hired)
- Pick projects that solve a problem you care about and teach you something new. Keep a running idea list, adding one idea per day. — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)

### Inferences
Recurring archetypes to seed the 25–40 idea pool (synthesized from the sources above):
1. **Deployed everyday tool with real users** (campus or club utility, browser extension, CLI published to npm/PyPI with downloads). Validation: MAU, installs, downloads.
2. **Systems-depth build with benchmarks** (KV store, rate limiter, job queue, search engine, P2P sync). Validation: throughput/latency numbers, tests, design write-up.
3. **End-to-end data pipeline on self-sourced data** (APIs/scraping/gov data → warehouse → model → dashboard → recommendation). Validation: eval metrics plus a $ or decision outcome.
4. **Applied ML/LLM system with an eval harness** (RAG or agent for a narrow real domain, with measured accuracy, cost and latency). Not a plain chatbot wrapper.
5. **Consulting-style engagement for a real client** (small business or campus org: process automation, KPI dashboard, pricing/demand analysis). Validation: hours saved, $ impact, adoption.
6. **Open-source contribution series** to a tool used in the target domain. Validation: merged non-trivial PRs.
7. **Hackathon/competition project carried past the weekend.** Validation: placement plus continued users.

### Gaps
- Few verifiable, recent (2025–2026) cases with documented evidence. Reddit content was mostly unreachable (403/loading mirrors). Counts like "9 offers" are self-reported.
- Couldn't find a credible curated idea list from a hiring authority. Most "top N project ideas" lists are SEO/vendor content and were left out.

## 6. Hackathons, open source and freelance/real-client work as complements

### Takeaway
All three work as complements when they carry their own validation. Hackathons count when you place, not when you merely participate. Open source counts when contributions are substantial or sustained. Real-client work is especially strong for consulting and business roles, and is listed under Experience only if paid. GSoC and MLH Fellowship are cited as internship-like alternatives, though outcome evidence is anecdotal.

### Cited Findings
- Hackathons: for new grads and juniors, list notable wins or placements briefly with placement and year. Don't list bare "participated in" entries, long event lists, or weekend projects that never progressed. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Competition placement is one of CodePath's three validation types ("3rd place at SomeFitnessHacks 2024"). Selective events count even without a win (Capital One "40/450+"). — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)
- Open source: list one-off PRs only if substantial. Maintainer or top-contributor roles are strong. "Big repo plus small contribution still equals small." A typo fix in a famous repo isn't worth listing. — [techinterview.org](https://www.techinterview.org/post/3233474610/side-projects-open-source-engineering-resume/)
- Hiring managers quoted by InfoWorld/Computerworld: mediocre contributions and short-lived commitments don't impress, while meaningful, sustained engagement with at least one project does. Open source isn't required but can help. — [InfoWorld](https://www.infoworld.com/article/2172193/hiring-managers-advise-job-seekers-to-contribute-to-open-source-projects-2.html); [Computerworld](https://www.computerworld.com/article/1518759/hiring-managers-advise-that-job-seekers-contribute-to-open-source-projects.html)
- With 2+ notable OSS contributions, give them their own section separate from Projects. [Practitioner opinion] — [DEV (PrismResume)](https://dev.to/prismresume/how-to-list-open-source-contributions-and-side-projects-on-your-resume-427c)
- GSoC is called a good alternative to internships. — [Evy Kassirer, Playing the Internship Game](https://evykassirer.github.io/playing-the-internship-game/0-Preparing/continuing_side_projects)
- An MLH Fellow's account: merged PRs during the fellowship led to a job offer from a mentoring company. [Anecdotal, MLH's own news site] — [MLH News, Nov 2024](https://news.mlh.io/fellowship-spotlight-sudipto-baral-11-18-2024)
- A Blind commenter argues a Big Tech internship outranks an OSS contribution. [Anecdotal] — [Blind](https://www.teamblind.com/post/value-of-open-source-experience-galtanht)
- Consulting: student consulting-club work "that mirrors real engagements," externships with client interaction, and case competitions are explicitly valued. — [Extern](https://www.extern.com/post/consulting-internship-mckinsey-bain-bcg-guide-2025)
- List work under Experience only if you were paid. Otherwise it goes under Projects. — [CodePath](https://www.codepath.org/news/how-to-have-side-projects-that-stand-out-and-why)

### Inferences
- Paid freelance work for a small business, even a few hundred dollars, can move a project from "Projects" to "Experience." For a student without internships that is a meaningful upgrade, so some pool ideas should be designed as small paid engagements.
- Building a pool project at a hackathon (e.g. an MLH event before fall 2026 applications), then continuing it afterward, stacks two validation types: placement and continued users.

### Gaps
- No official GSoC/MLH alumni outcome statistics were found in this pass.
- No source quantified how freelance/real-client work compares with personal projects for SWE internship callbacks.
