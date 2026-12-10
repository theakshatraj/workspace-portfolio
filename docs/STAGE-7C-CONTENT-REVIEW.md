# Stage 7C.1B final content review

## Workspace verification

The owner approved the local Stage 7B implementation and waived Git prerequisites. The workspace contains nine projects, three experiences, 13 content routes, 23 palette commands, 25 responsive cover derivatives and ten social cards. Static export, site-origin and indexing configuration, sitemap, robots and existing engineering and SEO suites are present.

The approved inventories and owner brief supplied the factual baseline. The public Gridbricks and ColdStart repository documentation confirmed implementation details. Six other linked repositories could not be opened through the web lookup. StarWave has no source link in the inventory. No separate approved résumé was located. [Gridbricks](https://github.com/theakshatraj/kjhwr) · [ColdStart](https://github.com/theakshatraj/coldstart)

## Editorial problems and principles

Case studies previously described what an outside reviewer could establish from screenshots or documentation. Similar summaries gave readers little sense of the distinct workflows. The revision leads with the product, explains the engineering through specific decisions and uses first person for individual contributions and collaborative language for UAV research. Historical, simulation and demo boundaries remain explicit.

## Overview before and after

**Greeting and lead in both versions.** Hey, I’m Akshat. I build software that connects intelligent systems with thoughtful interfaces.

**Before.** Working across full-stack development, backend engineering and applied AI, I enjoy turning complex technical problems into useful products.

**After.** My work spans backend engineering, full-stack development and applied AI. I enjoy building products where data, system design and user experience come together.

The Overview retains its category rows with project titles and counts. Individual summaries appear in the Projects library to preserve the established Overview layout.

**Education.** B.Tech in Computer Science and Engineering · Vellore Institute of Technology, Chennai · 2022–2026

## Project summaries and complete case studies

### MemeGIF Studio

**Library summary before.** An AI-powered video-to-GIF application that finds moments and generates downloadable captioned GIFs.

**Library summary after.** An AI-assisted tool that uses a prompt and video transcript to select moments and render them as captioned GIFs.

**Supporting search copy before.** An AI-powered video-to-GIF application that identifies relevant video moments and generates downloadable captioned GIFs.

**Supporting search copy after.** Turn a video into captioned, downloadable GIFs with a prompt.

**Case-study lead and metadata description.** An AI-assisted tool for turning video moments into captioned GIFs.

**Context.** Personal project

**Technical focus.** Applied AI · Full-stack Development · Media Engineering

**Technology.** React, Tailwind CSS, Node.js, Express, MongoDB, FFmpeg, OpenRouter API

**Date.** July 2025

**Cover caption.** Generated GIF results with captions and download actions.

**Cover alternative text.** MemeGIF Studio results interface showing three generated captioned GIFs

I built MemeGIF Studio to find moments in videos and turn them into captioned GIFs. The app uses AI to select moments from the transcript and FFmpeg to render them.

#### Prompt-driven moment selection

Browser-side trimming narrows the input video. The model uses the transcript and prompt to suggest clip timestamps and captions.

#### Deterministic GIF rendering

I added a deterministic fallback for unusable model responses so rendering can continue. FFmpeg generates a palette, then scales and encodes each clip with its caption burned in.

#### Partial results

Each GIF is processed separately so a failed render can leave the other downloads available.

#### Selection quality

A clip can render successfully and still miss the intent of the prompt. The quality of moment selection depends on the transcript and what the prompt asks for.

[Source](https://github.com/theakshatraj/ai-gif-generator) · [Live demo](https://ai-gif-generator.vercel.app/) · [Walkthrough](https://www.youtube.com/watch?v=gUuDciOe4u0&t=3s)

### E-commerce Product Recommender

**Library summary before.** A hybrid recommendation system personalizing product discovery with similarity, interactions and behavioral preferences.

**Library summary after.** This hybrid recommender combines similar products with patterns in user interactions and falls back to popular items when history is sparse.

**Supporting search copy before.** A hybrid recommendation system that personalizes product discovery using product similarity, user interactions and behavioral preferences.

**Supporting search copy after.** Discover products ranked by catalog similarity and shopper activity.

**Case-study lead and metadata description.** A hybrid recommendation system for personalized product discovery.

**Context.** Recommendation-system project using sample product and interaction data.

**Technical focus.** Applied AI · Machine Learning · Full-stack Development

**Technology.** Python, FastAPI, React, PostgreSQL, SQLAlchemy, Scikit-learn, OpenAI API, Alembic, Docker

**Cover caption.** Personalized recommendations from the sample product catalog.

**Cover alternative text.** Personalized product recommendations interface

**Gallery caption.** The product catalog used as the starting point for discovery.

**Gallery alternative text.** Product catalog interface used to browse the recommender system inventory

I built a hybrid recommender that combines product similarity with patterns in shopper activity. It can suggest products when history is sparse and personalize the ranking as interactions accumulate.

#### Catalog similarity and shopper behavior

TF-IDF and cosine similarity find products with similar catalog text, even with little interaction history. Collaborative signals capture patterns in shopper activity that product descriptions alone miss.

#### Cold-start recommendations

A popularity fallback gives new users a starting list before they build up enough interaction history.

#### Ranking and diversity

Category relevance and diversity shape the ranked list. The system also accounts for previous purchases when filtering recommendations.

#### Optional explanations

The optional LLM layer generates explanations when configured. The recommendation engine ranks products independently.

[Source](https://github.com/theakshatraj/product-recommender)

### Gridbricks

**Library summary before.** A historical wind-generation decision-support application that reconstructs forecasts available before a day-ahead cutoff.

**Library summary after.** A historical analysis tool that compares forecasts available at a day-ahead cutoff with actual wind generation.

**Supporting search copy before.** A historical wind-generation decision-support application that reconstructs forecasts available before a configurable day-ahead decision cutoff.

**Supporting search copy after.** Compare historical forecasts with actual wind generation.

**Case-study lead and metadata description.** A historical wind-generation dashboard for evaluating forecasts as they were available at decision time.

**Context.** Analysis of historical wind-generation decisions.

**Technical focus.** Data Engineering · Analytics · Backend Engineering

**Technology.** Python, FastAPI, React, Vite, Recharts, Parquet, Docker

**Cover caption.** Historical wind forecast and generation decision-support dashboard.

**Cover alternative text.** Gridbricks historical wind forecast decision dashboard

I built Gridbricks to revisit day-ahead wind-generation decisions using the information available at the time. It pairs historical Elexon BMRS forecasts with actual generation to show how those forecasts performed.

#### Forecast selection at the cutoff

For each delivery interval, the app selects the latest forecast published by the configurable cutoff. Excluding later forecasts avoids look-ahead bias by keeping future information out of the historical decision.

#### Align forecasts and actuals

Hourly forecast values are carried across their two half-hour settlement intervals for comparison with generation. Missing intervals stay missing, and the app tracks distinct forecast hours so the two halves do not count as independent forecasts.

#### Evaluate forecast error

The dashboard charts forecast and actual generation and summarizes bias and error. Decision-time bounds use earlier realized data and are withheld when calibration history is too short.

#### Interpret the historical results

Coverage measures how often actuals fell within the stated bounds. The cutoff is an analytical assumption, and the dashboard is for retrospective analysis.

[Source](https://github.com/theakshatraj/kjhwr) · [Live demo](https://gridbricks-three.vercel.app/) · [Walkthrough](https://www.youtube.com/watch?v=1Q9Vn3ZTlQM)

### ColdStart

**Library summary before.** A historical service reliability dashboard for identifying performance deterioration and prioritizing investigation.

**Library summary after.** A reliability dashboard that compares error rates, failed requests and latency with a historical baseline.

**Supporting search copy before.** A historical service reliability analysis dashboard that identifies deterioration in service performance and helps prioritize investigation.

**Supporting search copy after.** See which services deteriorated across two historical reporting periods.

**Case-study lead and metadata description.** A dashboard for comparing historical service reliability and explaining which services need attention.

**Context.** Historical reliability analysis using two seven-day comparison windows.

**Technical focus.** Reliability Engineering · Analytics · Full-stack Development

**Technology.** React, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React, Express, Node.js

**Cover caption.** Historical service reliability overview with comparative indicators.

**Cover alternative text.** ColdStart operations overview showing historical service reliability indicators

I built ColdStart to help engineers spot deteriorating services in historical usage data. It compares reporting periods and shows which changes in error rates, failed requests and latency warrant a closer look.

#### Compare like periods

Attention rules compare the latest seven-day window with the preceding seven days. Service filters narrow the indicators, history chart and table together.

#### Show the reason for each flag

An Express API normalizes the source records and aggregates metrics in memory. The dashboard reports changes in error rate and median daily p95 latency, and estimates excess failures using the baseline error rate.

#### Make missing data visible

Chart gaps and coverage counts show where observations are missing. The rules can report insufficient history when a comparison cannot be made. These flags help prioritize a follow-up investigation.

[Source](https://github.com/theakshatraj/coldstart) · [Live demo](https://coldstart-048d.onrender.com/)

### Thinkbox

**Library summary before.** A personal cloud storage application for uploading, organizing, searching, sharing and managing files.

**Library summary after.** A personal cloud storage app for uploading, finding, organizing and sharing files.

**Supporting search copy before.** A personal cloud storage application for uploading, organizing, searching, sharing and managing files through a centralized dashboard.

**Supporting search copy after.** Store, find and share personal files from one dashboard.

**Case-study lead and metadata description.** A personal cloud drive for organizing files and controlling who can access them.

**Context.** Personal cloud storage and file management.

**Technical focus.** Full-stack Development · Backend Engineering

**Technology.** Next.js, React, TypeScript, Appwrite, Tailwind CSS

**Cover caption.** Storage usage by category and recently uploaded files.

**Cover alternative text.** Thinkbox dashboard showing storage usage by file category

Thinkbox is my take on personal cloud storage, built around a simple interface for uploading, organizing and sharing files. Behind the dashboard, I focused on coordinating storage operations with file metadata and keeping access scoped to the appropriate users.

#### File operations and organization

After sign-in, Thinkbox supports parallel uploads and organizes files into categories. Search and sorting help people find files, and the same dashboard handles downloads, renaming, deletion and storage usage.

#### Coordinate storage and metadata

Appwrite stores file contents separately from the records used to organize and share them. If a metadata write fails after an upload, a compensating cleanup removes the uploaded object.

#### Keep access scoped

Server-side queries limit results by ownership or sharing access. That boundary matters when the same dashboard lists files a user owns and files other people have shared.

[Source](https://github.com/theakshatraj/thinkbox) · [Live demo](https://thinkbox-drive.vercel.app/)

### StarWave

**Library summary before.** A full-stack influencer collaboration platform connecting brands and creators through discovery, events and bookings.

**Library summary after.** A platform for brands to discover creators, save profiles and manage events and bookings.

**Supporting search copy before.** A full-stack influencer collaboration platform connecting brands and creators through profile discovery, event management, bookings and saved influencers.

**Supporting search copy after.** Browse creator profiles and manage brand collaborations.

**Case-study lead and metadata description.** An early full-stack project for connecting brands and influencers through events and bookings.

**Context.** My first full-stack project.

**Technical focus.** Full-stack Development · Web Development

**Technology.** HTML, CSS, JavaScript, jQuery, Bootstrap 5, Node.js, Express, MySQL, Cloudinary, Nodemailer

**Status.** Early demo

**Demo notice.** This early demo stores passwords in plaintext. Watch the walkthrough to explore it, and avoid creating an account or entering personal information.

**Cover caption.** The landing page for brands and creators.

**Cover alternative text.** StarWave landing page for brands and influencers

StarWave was my first full-stack project. I built it around a brand's workflow of finding creators, saving profiles for later and managing collaborations through events and bookings.

#### From discovery to booking

Brands and creators have profile workflows. Saved influencers give brands a shortlist they can return to as they plan a collaboration.

#### Connect the interface to stored records

An Express backend persists profiles, events and bookings in MySQL. Cloudinary handles image uploads, and Nodemailer handles email notifications.

#### Profiles, events and bookings

I used the database to carry the collaboration workflow beyond discovery, so profiles could be saved and event bookings managed over time.

[Watch demo](https://www.youtube.com/watch?v=raAGs1JHG-0&t=279s) · [Live demo](https://starwave-48dr.onrender.com/)

### GitHub Repository Searcher

**Library summary before.** A Java REST API for searching GitHub repositories, preventing duplicate records and querying persisted results.

**Library summary after.** A Java backend stores GitHub search results without duplicates and supports filtered, sorted and paginated queries.

**Supporting search copy before.** A Java-based REST API that searches GitHub repositories, stores results without duplicates and exposes persisted data through filtering and sorting endpoints.

**Supporting search copy after.** Search GitHub and query saved repository records through a REST API.

**Case-study lead and metadata description.** A Java REST API for collecting GitHub repository data and querying it from PostgreSQL.

**Context.** Backend project with a REST API.

**Technical focus.** Backend Engineering · API Development

**Technology.** Java, Spring Boot, PostgreSQL, Spring Data JPA, Flyway, OpenAPI / Swagger, JUnit, Mockito, Testcontainers

**Cover caption.** Swagger interface for the backend-focused repository search API.

**Cover alternative text.** Swagger API interface for GitHub Repository Searcher

GitHub Repository Searcher is a backend service for building a queryable collection of repository records. A client can search GitHub, save the returned records and query the stored collection later.

#### Handle repeated searches

The service uses GitHub repository IDs as stable keys. Transactional upserts update existing records when a search returns a repository that is already stored.

#### Query the stored collection

Spring Data JPA handles database-backed filtering, sorting and pagination. Consistent REST responses give clients a common way to consume the results.

#### Manage and test the database boundary

Flyway manages schema migrations. The backend test setup uses JUnit and Mockito alongside Testcontainers for database-backed tests.

[Source](https://github.com/theakshatraj/github-repository-searcher)

### Fintrack

**Library summary before.** A personal finance dashboard for exploring sample income, expenses, transactions and spending patterns.

**Library summary after.** A personal finance demo with monthly summaries, category breakdowns and searchable sample transactions.

**Supporting search copy before.** A personal finance dashboard for exploring income, expenses, transactions and spending patterns through an interactive interface.

**Supporting search copy after.** Explore income, expenses and transactions in a sample finance dashboard.

**Case-study lead and metadata description.** A responsive personal finance dashboard demo with interactive charts and transaction tools.

**Context.** Frontend demo with sample financial data and simulated user roles.

**Technical focus.** Frontend Engineering · Data Visualization

**Technology.** React, TypeScript, Vite, Zustand, Recharts, Tailwind CSS

**Cover caption.** Financial overview dashboard shown in dark appearance.

**Cover alternative text.** Fintrack financial overview dashboard in dark appearance

I built Fintrack to put a monthly financial overview and transaction management in one responsive dashboard. Sample transactions give the summaries and category breakdowns a concrete set of entries to explore.

#### Transactions and reporting

The overview summarizes income, expenses and spending by category. Search and filters narrow the transaction list to the entries a visitor wants to examine.

#### Client-side state and charts

Zustand holds dashboard state in the browser. The transaction list exposes individual entries, while Recharts presents the financial data as monthly and category views. The layout adapts to smaller screens and supports light and dark themes.

#### Demo scope

Fintrack runs on sample financial data. Viewer and administrator roles are simulated in the frontend.

[Source](https://github.com/theakshatraj/fintrack) · [Live demo](https://fintrack-aksh.vercel.app/)

### Learning-Based UAV Navigation

**Library summary before.** A simulation-based research project exploring neural-network direction prediction in obstacle-rich environments.

**Library summary after.** Our research uses synthetic scenarios to study learned direction prediction and obstacle avoidance in simulation.

**Supporting search copy before.** A simulation-based research project exploring neural-network direction prediction for UAV navigation in obstacle-rich environments.

**Supporting search copy after.** Explore how a neural network predicts travel direction in simulated UAV scenarios.

**Case-study lead and metadata description.** Collaborative research on learning-based UAV navigation in simulated environments.

**Context.** Collaborative academic research evaluated in simulation.

**Technical focus.** Research & ML · Simulation · Applied AI

**Technology.** Python, PyBullet, NumPy

**Cover caption.** Navigation environment and simulated trajectories.

**Cover alternative text.** Simulated UAV navigation environment with plotted trajectories

**Gallery caption.** A view of the PyBullet simulation environment and synthetic camera outputs.

**Gallery alternative text.** PyBullet simulation interface showing synthetic camera outputs

Our research explores whether a neural network can predict a direction of travel for a UAV navigating obstacles in PyBullet simulation.

#### Synthetic scenarios and model inputs

We generate synthetic scenarios with different obstacle arrangements. We turn the navigation state from those scenarios into inputs for training the network to predict a direction vector.

#### Direction prediction and trajectory evaluation

The model predicts a local direction of travel. A complete trajectory is the path that emerges across successive steps in simulation. We examine those paths to evaluate how the directions translate into navigation and obstacle avoidance.

#### Simulation scope

The evaluation is limited to simulated environments. Physical UAV testing was outside the scope of the project.

[Source](https://github.com/theakshatraj/uav-snn-navigation)

## Experience

My work on fitness commerce, media processing and educational software.

### HowITrain

Freelance Developer | Upwork · Full-Stack Developer · September 2026 – Present · Remote

I’m building HowITrain, a commerce platform for fitness creators to sell training and nutrition plans and for followers to use their purchases and track progress.

- Built the application foundation with Next.js, TypeScript and Supabase.
- Designed the PostgreSQL schema and added row-level policies and server-side checks for paid content.
- Implemented OTP and magic-link sign-in, integrated Razorpay payments and webhook verification, and added automated tests.

**Technology.** Next.js, TypeScript, Supabase, PostgreSQL, Razorpay, Playwright

[Visit HowITrain](https://www.howitrain.com/)

**Preview caption.** HowITrain · In development

**Preview alternative text.** HowITrain mobile landing page showing creator and follower sign-in options above a runner training outdoors.

### Persist Ventures

Persist Ventures · Full Stack AI Developer · July 2025 – September 2025 · Remote — Los Angeles, United States

I worked on the backend and interface for a video-to-GIF workflow, from transcription and captions through batch export.

- Reworked GIF generation into three interactive steps and automated key rotation for API integrations.
- Built and maintained backend pipelines for Whisper transcription, caption generation and batch GIF export.
- Tested the full generation flow, fixed production issues and refined how the interface called the backend.

### Daira Edtech

Daira Edtech · Full Stack Developer Intern · March 2025 – July 2025 · Chennai, India

I helped build educational websites and interactive tools for assessments and learning.

- Migrated an assessment platform to Next.js and implemented the Daira Edtech and Jiveesha websites from Framer designs.
- Built interactive level maps and characters for cognitive assessments.
- Built voice-based activities with browser audio recording and speech synthesis, and contributed to student performance analytics.

**Technology.** Next.js, Web Audio API, MediaRecorder, Speech Synthesis

## About

### A little about me.

I'm Akshat Raj, a software engineer with a background in computer science and engineering from VIT Chennai.

I enjoy working across the software stack, from designing APIs and processing data to building interfaces that make complex functionality easy to use.

I'm particularly interested in backend systems, applied AI and building practical software products. I care about understanding how things work beneath the interface, making thoughtful technical decisions and keeping the experience simple for the people using it.

### What I work with

**Backend & systems.** I build REST APIs and the services that fetch, process and store their data.

Node.js, Express, Python, Java, REST APIs

**Frontend & product.** I build interfaces for browsing, filtering and managing data.

React, Next.js, TypeScript, Tailwind CSS

**Applied AI.** I use models for tasks such as selecting video moments and ranking recommendations.

LLM integration, Media processing, Machine learning, Recommendation systems

**Data & infrastructure.** I work with relational and document databases, hosted storage and containerized development.

PostgreSQL, MongoDB, MySQL, Supabase, Appwrite, Docker

### How I approach building

**Start with the problem.** Start with the task someone needs to finish, then work backward to the data and services it requires.

**Build for reliability.** Decide what should happen when a step fails, especially when a workflow writes to more than one service.

**Keep interfaces simple.** Show people what changed and give them a clear next action.

### Achievements

- Startupathon 2025 · Winner
- Smart India Hackathon 2023 · Internal round winner
- IBM Watsonx Generative AI · Certification

### Contact

Let’s connect.

Email me about an engineering role, a freelance project or a collaboration. You can also find me on GitHub and LinkedIn.

[live.akshatraj@gmail.com](mailto:live.akshatraj@gmail.com) · [GitHub](https://github.com/theakshatraj) · [LinkedIn](https://linkedin.com/in/akshat-raj-096118274)

## Interface microcopy

Navigation labels remain Overview, Projects, Experience and About. Contact links to the About page’s contact section. The palette uses the revised library summaries. Existing labels for search, clipboard feedback and external links remain where they already serve the user.

### components/overview-page.tsx

- A collection of things I’ve built, explored and learned from. → Applications, data projects and research
- A personal note → Engineering approach
- Start with the problem. Make the useful thing feel simple. → Start with the workflow people need, then design the interface around it.
- Care about the details that make software dependable. → Plan for incomplete data and for individual steps to fail.
- Find practical ways for intelligent systems to help people. → Use AI for a specific task and plan for outputs the rest of the system can’t use.
- A little context → Education
- Removed the footer tagline. The footer shows © Akshat Raj and GitHub.

### components/about-page-content.tsx

- Always interested in meaningful software projects, engineering challenges and new opportunities. → Email me about an engineering role, a freelance project or a collaboration. You can also find me on GitHub and LinkedIn.

### components/experience-page-content.tsx

- Where I’ve worked and what I’ve built along the way. → My work on fitness commerce, media processing and educational software.

### components/projects-library-page.tsx

- Software, experiments and research across the areas I enjoy building in. → Browse my applications, data projects and research by area or technology.

### components/command-palette.tsx

- Try a project name, technology or page. → Try a project, technology, page or action.

### app/not-found.tsx

- The page you requested isn’t part of this workspace. → This page couldn’t be found.

## Metadata and social content

Case-study metadata, Open Graph descriptions and CreativeWork JSON-LD use the revised leads above. Person JSON-LD uses the Overview positioning. Existing titles, default homepage metadata, site-origin rules, sitemaps and indexing policies were preserved. The existing social card descriptions still cover the same products and domains. The ten card images and template were preserved.

**Projects.** Browse 9 projects by Akshat Raj, including a personal cloud drive, a video-to-GIF tool and historical data dashboards.

**Experience.** Akshat Raj’s engineering work on fitness commerce for HowITrain, media processing at Persist Ventures and educational software at Daira Edtech.

**About.** Meet Akshat Raj, a software engineer working across backend development, full-stack applications and applied AI.

## Claims excluded

- Screenshot and source-review commentary, unconfirmed API hosting claims, and unspecified research metrics.
- Claims about Thinkbox AI tagging, summaries or semantic search, and recommender accuracy percentages or exact ranking weights.
- Live market or service operations for the historical dashboards, live banking and production authentication for Fintrack, and physical deployment or multi-UAV coordination for the academic study.
- Internship performance figures in personal project copy and unapproved business or adoption metrics.

## Owner confirmation

- Confirm which recommender deployment, if any, enables generated explanations.
- Confirm the UAV contribution breakdown and which evaluation findings are approved for publication.
- Confirm whether a public API URL exists for GitHub Repository Searcher.
- Confirm approved project source snapshots if more implementation detail is needed for the inaccessible repositories.
- Confirm updated StarWave demo guidance if its password handling has changed.

## Stage 7C.1 changed files and backup

Original paths, files and SHA-256 hashes are recorded under `.private-review/stage-7c-backup-20261210-152505/`. The backup sits outside the app source and public export.

- `lib/portfolio-data.ts`
- `lib/case-study-content.ts`
- `lib/experience-data.ts`
- `lib/profile-data.ts`
- `lib/workspace-data.ts`
- `components/overview-page.tsx`
- `components/about-page-content.tsx`
- `components/experience-page-content.tsx`
- `components/command-palette.tsx`
- `components/projects-library-page.tsx`
- `app/not-found.tsx`
- `app/about/page.tsx`
- `app/experience/page.tsx`
- `app/projects/page.tsx`
- `components/case-study-page.tsx`
- `tests/unit/inventory.test.ts`
- `docs/STAGE-7C-CONTENT-REVIEW.md` (new)

## Stage 7C.1 validation

- ESLint and TypeScript passed.
- Vitest passed all 43 tests, including the content inventory. The Thinkbox image check now validates the original approved cover by SHA-256 so its alternative text can describe the view.
- Next.js completed the static export with all 13 content routes.
- The default SEO export suite passed 8/8 and the static-server suite passed 7/7. The explicitly indexable release fixture was not rerun.
- The public source and exported HTML scan found none of the targeted evidence-review phrases.
- The backup SHA-256 manifest was verified against every backed-up file.

- Desktop and mobile Chrome checks covered all 13 pages at 1440, 390 and 320 CSS pixels. The pages fit the viewport, the checked headings and copy showed no clipping, and all project and experience images loaded. Screenshots are in the backup layout directory.

## Stage 7C.1 navigation observations

Experience, About and Contact worked from the sidebar or mobile drawer in local Chrome at 1440, 390 and 320 CSS pixels. Contact resolved to `/about#contact` and the section was present. The reported issue did not reproduce on the local static export.

## Stage 7C.1B changes

- Overview and About use the approved introductions. The footer keeps the copyright and GitHub link. The 404 uses a simpler message and palette guidance includes technology searches.
- MemeGIF Studio explains the boundary between model-selected moments and deterministic rendering. Thinkbox foregrounds storage cleanup and access boundaries. Gridbricks names look-ahead bias, and ColdStart frames historical comparison as an engineering investigation.
- The recommender explains complementary ranking signals, purchase-aware filtering and a separate optional explanation layer. The GitHub repository searcher retains the approved backend description.
- Fintrack gives transaction management and client-side dashboard state more space. UAV research connects synthetic scenarios and model inputs to direction vectors and simulated trajectories.
- StarWave puts the plaintext password disclosure and walkthrough guidance in one case-study notice. The library’s live demo link is labeled “Live demo · browse only.” The external destinations and walkthrough-first ordering are preserved.
- Persist Ventures highlights API key rotation, the media pipeline, end-to-end testing and production fixes. HowITrain and Daira Edtech retain their approved copy.
- The library and palette share the refined summaries. Existing social-card images, metadata architecture and indexing logic were preserved.

## Final factual questions for the owner

- **Fintrack.** Please provide the approved source snapshot or README plus the transaction UI, Zustand store and selectors. Confirm creation, editing and deletion, sorting and category filters, reload persistence, month-over-month comparisons, savings rate, running balance and which transaction changes update each chart. The linked source and demo were unavailable through the web lookup, so the public copy omits those specific claims.
- **UAV research.** Please provide the approved report or methods section, scenario generator and state encoding, and training and evaluation scripts or results appendix. Confirm the approximate scenario count, the eight state fields, how the direction vector is applied in simulation, and any publishable results or attribution. The linked repository was unavailable, so the public case study describes the workflow qualitatively.
- **Persist Ventures.** Share an approved résumé excerpt and permission for any performance figures you want published. The copy uses the approved qualitative contributions.

## Stage 7C.1B changed files and backup

Original paths and SHA-256 hashes are recorded in `.private-review/stage-7c-1b-backup-20261210-161627/`. The earlier backup remains in place. The root Git ignore rule covers both directories, which sit outside public assets and static export.

- `.gitignore`
- `lib/workspace-data.ts`
- `lib/profile-data.ts`
- `lib/portfolio-data.ts`
- `lib/case-study-content.ts`
- `lib/experience-data.ts`
- `components/overview-page.tsx`
- `components/case-study-page.tsx`
- `components/projects-library-page.tsx`
- `components/command-palette.tsx`
- `app/not-found.tsx`
- `docs/STAGE-7C-CONTENT-REVIEW.md`

## Stage 7C.1B validation

- ESLint and TypeScript passed. All 43 unit tests passed, including the inventory checks for nine projects, three experience entries, 23 palette commands and 13 content routes. The Thinkbox summary retains the phrase “cloud storage” so it still matches the existing palette search.
- Both static builds succeeded. The indexable release fixture passed 8/8 SEO checks using a reserved test origin. The default non-indexable export was rebuilt afterward and passed 8/8 SEO checks. Its robots file disallows crawling and the fixture origin is absent.
- All 130 checked canonical copy entries matched this review document. The public source and exported HTML contained none of the targeted evidence-review phrases.
- The timestamped backup matched its SHA-256 manifest. Neither backup is under public assets or present in the static export.
- Chrome layout checks covered all 13 content routes and the exported 404 page at 1440, 390 and 320 CSS pixels. The checked copy fit without clipping or horizontal overflow, and all images loaded when brought into the check. Desktop and mobile screenshots are in the new backup’s layout directory. The local static server serves plain text for unknown routes, so the exported 404 HTML was inspected directly.
