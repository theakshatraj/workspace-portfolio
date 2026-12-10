import type { CaseStudyApprovalStatus, CaseStudyKey } from '@/lib/portfolio-data'

export type CaseStudySectionKind =
  | 'overview'
  | 'problem'
  | 'approach'
  | 'workflow'
  | 'engineering-decision'
  | 'challenge'
  | 'result'
  | 'limitation'
  | 'note'

export type CaseStudySection = {
  id: string
  heading: string
  kind: CaseStudySectionKind
  paragraphs: readonly string[]
  bullets?: readonly string[]
}

export type ArchitectureDiagram = {
  title: string
  description: string
  nodes: readonly string[]
  connections: readonly { from: string; to: string; label?: string }[]
  textEquivalent: string
}

export type CaseStudyImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type CaseStudyContent = {
  title: string
  summary: string
  introduction: string
  approvalStatus: CaseStudyApprovalStatus
  sections: readonly CaseStudySection[]
  architecture?: ArchitectureDiagram
}

export const caseStudyContent: Record<CaseStudyKey, CaseStudyContent> = {
  'memegif-studio': {
    title: "MemeGIF Studio",
    summary: "An AI-assisted tool for turning video moments into captioned GIFs.",
    introduction: "I built MemeGIF Studio to find moments in videos and turn them into captioned GIFs. The app uses AI to select moments from the transcript and FFmpeg to render them.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Prompt-driven moment selection",
        kind: 'overview',
        paragraphs: ["Browser-side trimming narrows the input video. The model uses the transcript and prompt to suggest clip timestamps and captions."],
      },
      {
        id: 'engineering-approach',
        heading: "Deterministic GIF rendering",
        kind: 'engineering-decision',
        paragraphs: ["I added a deterministic fallback for unusable model responses so rendering can continue. FFmpeg generates a palette, then scales and encodes each clip with its caption burned in."],
      },
      {
        id: 'capabilities',
        heading: "Partial results",
        kind: 'workflow',
        paragraphs: ["Each GIF is processed separately so a failed render can leave the other downloads available."],
      },
      {
        id: 'limitations',
        heading: "Selection quality",
        kind: 'limitation',
        paragraphs: ["A clip can render successfully and still miss the intent of the prompt. The quality of moment selection depends on the transcript and what the prompt asks for."],
      },
    ],
  },
  'ecommerce-product-recommender': {
    title: "E-commerce Product Recommender",
    summary: "A hybrid recommendation system for personalized product discovery.",
    introduction: "I built a hybrid recommender that combines product similarity with patterns in shopper activity. It can suggest products when history is sparse and personalize the ranking as interactions accumulate.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Catalog similarity and shopper behavior",
        kind: 'overview',
        paragraphs: ["TF-IDF and cosine similarity find products with similar catalog text, even with little interaction history. Collaborative signals capture patterns in shopper activity that product descriptions alone miss."],
      },
      {
        id: 'engineering-approach',
        heading: "Cold-start recommendations",
        kind: 'engineering-decision',
        paragraphs: ["A popularity fallback gives new users a starting list before they build up enough interaction history."],
      },
      {
        id: 'capabilities',
        heading: "Ranking and diversity",
        kind: 'workflow',
        paragraphs: ["Category relevance and diversity shape the ranked list. The system also accounts for previous purchases when filtering recommendations."],
      },
      {
        id: 'limitations',
        heading: "Optional explanations",
        kind: 'limitation',
        paragraphs: ["The optional LLM layer generates explanations when configured. The recommendation engine ranks products independently."],
      },
    ],
  },
  'gridbricks': {
    title: "Gridbricks",
    summary: "A historical wind-generation dashboard for evaluating forecasts as they were available at decision time.",
    introduction: "I built Gridbricks to revisit day-ahead wind-generation decisions using the information available at the time. It pairs historical Elexon BMRS forecasts with actual generation to show how those forecasts performed.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Forecast selection at the cutoff",
        kind: 'overview',
        paragraphs: ["For each delivery interval, the app selects the latest forecast published by the configurable cutoff. Excluding later forecasts avoids look-ahead bias by keeping future information out of the historical decision."],
      },
      {
        id: 'decision-window',
        heading: "Align forecasts and actuals",
        kind: 'engineering-decision',
        paragraphs: ["Hourly forecast values are carried across their two half-hour settlement intervals for comparison with generation. Missing intervals stay missing, and the app tracks distinct forecast hours so the two halves do not count as independent forecasts."],
      },
      {
        id: 'engineering-approach',
        heading: "Evaluate forecast error",
        kind: 'workflow',
        paragraphs: ["The dashboard charts forecast and actual generation and summarizes bias and error. Decision-time bounds use earlier realized data and are withheld when calibration history is too short."],
      },
      {
        id: 'limitations',
        heading: "Interpret the historical results",
        kind: 'limitation',
        paragraphs: ["Coverage measures how often actuals fell within the stated bounds. The cutoff is an analytical assumption, and the dashboard is for retrospective analysis."],
      },
    ],
  },
  'coldstart': {
    title: "ColdStart",
    summary: "A dashboard for comparing historical service reliability and explaining which services need attention.",
    introduction: "I built ColdStart to help engineers spot deteriorating services in historical usage data. It compares reporting periods and shows which changes in error rates, failed requests and latency warrant a closer look.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Compare like periods",
        kind: 'overview',
        paragraphs: ["Attention rules compare the latest seven-day window with the preceding seven days. Service filters narrow the indicators, history chart and table together."],
      },
      {
        id: 'signals',
        heading: "Show the reason for each flag",
        kind: 'engineering-decision',
        paragraphs: ["An Express API normalizes the source records and aggregates metrics in memory. The dashboard reports changes in error rate and median daily p95 latency, and estimates excess failures using the baseline error rate."],
      },
      {
        id: 'limitations',
        heading: "Make missing data visible",
        kind: 'workflow',
        paragraphs: ["Chart gaps and coverage counts show where observations are missing. The rules can report insufficient history when a comparison cannot be made. These flags help prioritize a follow-up investigation."],
      },
    ],
  },
  'thinkbox': {
    title: "Thinkbox",
    summary: "A personal cloud drive for organizing files and controlling who can access them.",
    introduction: "Thinkbox is my take on personal cloud storage, built around a simple interface for uploading, organizing and sharing files. Behind the dashboard, I focused on coordinating storage operations with file metadata and keeping access scoped to the appropriate users.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "File operations and organization",
        kind: 'overview',
        paragraphs: ["After sign-in, Thinkbox supports parallel uploads and organizes files into categories. Search and sorting help people find files, and the same dashboard handles downloads, renaming, deletion and storage usage."],
      },
      {
        id: 'engineering-approach',
        heading: "Coordinate storage and metadata",
        kind: 'engineering-decision',
        paragraphs: ["Appwrite stores file contents separately from the records used to organize and share them. If a metadata write fails after an upload, a compensating cleanup removes the uploaded object."],
      },
      {
        id: 'limitations',
        heading: "Keep access scoped",
        kind: 'workflow',
        paragraphs: ["Server-side queries limit results by ownership or sharing access. That boundary matters when the same dashboard lists files a user owns and files other people have shared."],
      },
    ],
  },
  'starwave': {
    title: "StarWave",
    summary: "An early full-stack project for connecting brands and influencers through events and bookings.",
    introduction: "StarWave was my first full-stack project. I built it around a brand's workflow of finding creators, saving profiles for later and managing collaborations through events and bookings.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "From discovery to booking",
        kind: 'overview',
        paragraphs: ["Brands and creators have profile workflows. Saved influencers give brands a shortlist they can return to as they plan a collaboration."],
      },
      {
        id: 'engineering-approach',
        heading: "Connect the interface to stored records",
        kind: 'engineering-decision',
        paragraphs: ["An Express backend persists profiles, events and bookings in MySQL. Cloudinary handles image uploads, and Nodemailer handles email notifications."],
      },
      {
        id: 'limitations',
        heading: "Profiles, events and bookings",
        kind: 'limitation',
        paragraphs: ["I used the database to carry the collaboration workflow beyond discovery, so profiles could be saved and event bookings managed over time."],
      },
    ],
  },
  'github-repository-searcher': {
    title: "GitHub Repository Searcher",
    summary: "A Java REST API for collecting GitHub repository data and querying it from PostgreSQL.",
    introduction: "GitHub Repository Searcher is a backend service for building a queryable collection of repository records. A client can search GitHub, save the returned records and query the stored collection later.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Handle repeated searches",
        kind: 'overview',
        paragraphs: ["The service uses GitHub repository IDs as stable keys. Transactional upserts update existing records when a search returns a repository that is already stored."],
      },
      {
        id: 'engineering-approach',
        heading: "Query the stored collection",
        kind: 'engineering-decision',
        paragraphs: ["Spring Data JPA handles database-backed filtering, sorting and pagination. Consistent REST responses give clients a common way to consume the results."],
      },
      {
        id: 'limitations',
        heading: "Manage and test the database boundary",
        kind: 'workflow',
        paragraphs: ["Flyway manages schema migrations. The backend test setup uses JUnit and Mockito alongside Testcontainers for database-backed tests."],
      },
    ],
  },
  'fintrack': {
    title: "Fintrack",
    summary: "A responsive personal finance dashboard demo with interactive charts and transaction tools.",
    introduction: "I built Fintrack to put a monthly financial overview and transaction management in one responsive dashboard. Sample transactions give the summaries and category breakdowns a concrete set of entries to explore.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Transactions and reporting",
        kind: 'overview',
        paragraphs: ["The overview summarizes income, expenses and spending by category. Search and filters narrow the transaction list to the entries a visitor wants to examine."],
      },
      {
        id: 'engineering-approach',
        heading: "Client-side state and charts",
        kind: 'engineering-decision',
        paragraphs: ["Zustand holds dashboard state in the browser. The transaction list exposes individual entries, while Recharts presents the financial data as monthly and category views. The layout adapts to smaller screens and supports light and dark themes."],
      },
      {
        id: 'limitations',
        heading: "Demo scope",
        kind: 'limitation',
        paragraphs: ["Fintrack runs on sample financial data. Viewer and administrator roles are simulated in the frontend."],
      },
    ],
  },
  'learning-based-uav-navigation': {
    title: "Learning-Based UAV Navigation",
    summary: "Collaborative research on learning-based UAV navigation in simulated environments.",
    introduction: "Our research explores whether a neural network can predict a direction of travel for a UAV navigating obstacles in PyBullet simulation.",
    approvalStatus: 'approved',
    sections: [
      {
        id: 'overview',
        heading: "Synthetic scenarios and model inputs",
        kind: 'overview',
        paragraphs: ["We generate synthetic scenarios with different obstacle arrangements. We turn the navigation state from those scenarios into inputs for training the network to predict a direction vector."],
      },
      {
        id: 'engineering-approach',
        heading: "Direction prediction and trajectory evaluation",
        kind: 'engineering-decision',
        paragraphs: ["The model predicts a local direction of travel. A complete trajectory is the path that emerges across successive steps in simulation. We examine those paths to evaluate how the directions translate into navigation and obstacle avoidance."],
      },
      {
        id: 'limitations',
        heading: "Simulation scope",
        kind: 'limitation',
        paragraphs: ["The evaluation is limited to simulated environments. Physical UAV testing was outside the scope of the project."],
      },
    ],
  },
}
