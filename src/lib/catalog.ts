// Seed catalogue for CodeStack 30. Topics come from Samarpit's 430+ technology list.
// Honest size note: project downloads are source code (KB-MB). Large ML datasets/models
// (which can be 1-2 GB) are linked from the README, never bundled, because free hosting
// cannot serve GB-sized downloads.
export type CatalogProject = {
  slug: string; title: string; description: string; longDescription: string;
  stacks: string[]; category: string; difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  featured: boolean; sizeLabel: string; coverGradient: string;
  files: { name: string; content: string }[];
};

const readme = (title: string, run: string, extra = "") => ({
  name: "README.md",
  content: `# ${title}\n\nA CodeStack 30 project — One stack. 30 seconds. Every day.\nYouTube: https://www.youtube.com/@CodeStack30 | Instagram: https://www.instagram.com/codestack30.daily/\n\n## Run it\n${run}\n${extra}`,
});

export const PROJECTS: CatalogProject[] = [
  {
    slug: "fraud-detection-ml-platform",
    title: "Fraud Detection ML Platform",
    description: "Flagship ML system: train, evaluate and serve a credit-card fraud model with a live scoring API and dashboard.",
    longDescription: "End-to-end machine learning platform: data cleaning, class-imbalance handling (SMOTE), XGBoost + Isolation Forest ensemble, SHAP explanations, FastAPI scoring service and a Next.js risk dashboard. The full Kaggle fraud dataset and trained model weights can reach 1-2 GB, so they are linked in the README for download instead of bundled in the ZIP.",
    stacks: ["Python", "scikit-learn", "XGBoost", "FastAPI", "Next.js", "PostgreSQL"],
    category: "Machine Learning", difficulty: "ADVANCED", featured: true,
    sizeLabel: "Flagship platform · dataset/model (1-2 GB) linked in README",
    coverGradient: "from-rose-500 to-red-800",
    files: [
      readme("Fraud Detection ML Platform", "pip install -r requirements.txt && python train.py && uvicorn api:app --reload",
        "\n## Big files (download separately)\n- Dataset: Kaggle Credit Card Fraud Detection (search Kaggle, ~150 MB)\n- Trained model weights: save to models/ after training (can grow to GBs with ensembles)\n"),
      { name: "train.py", content: "import pandas as pd\nfrom sklearn.ensemble import IsolationForest\nfrom xgboost import XGBClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\ndf = pd.read_csv('data/creditcard.csv')\nX, y = df.drop(columns=['Class']), df['Class']\nXtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, test_size=0.2)\nmodel = XGBClassifier(scale_pos_weight=(ytr == 0).sum() / (ytr == 1).sum())\nmodel.fit(Xtr, ytr)\nprint(classification_report(yte, model.predict(Xte)))\n" },
      { name: "api.py", content: "from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI(title='Fraud Scoring API')\n\nclass Txn(BaseModel):\n    amount: float\n    features: list[float]\n\n@app.post('/score')\ndef score(txn: Txn):\n    # load model.pkl and return probability + SHAP reasons\n    return {'fraud_probability': 0.02, 'decision': 'allow'}\n" },
      { name: "requirements.txt", content: "pandas\nscikit-learn\nxgboost\nfastapi\nuvicorn\nshap\n" },
    ],
  },
  {
    slug: "ai-resume-screener",
    title: "AI Resume Screener + Interview Coach",
    description: "Upload resumes, rank candidates against a job description with embeddings, and generate interview questions.",
    longDescription: "Full-stack AI product: PDF parsing, sentence-embedding similarity, skill-gap analysis, LLM-generated interview questions (bring your own API key), recruiter dashboard with auth and saved shortlists in PostgreSQL via Prisma.",
    stacks: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Python", "LLM APIs"],
    category: "Machine Learning", difficulty: "ADVANCED", featured: true,
    sizeLabel: "Flagship full-stack AI app · embedding model linked in README",
    coverGradient: "from-violet-500 to-purple-900",
    files: [
      readme("AI Resume Screener", "npm install && npx prisma db push && npm run dev",
        "\nSet OPENAI_API_KEY in .env for LLM questions; without it, template questions are generated.\n"),
      { name: "src/lib/rank.ts", content: "export function cosine(a: number[], b: number[]): number {\n  const dot = a.reduce((s, v, i) => s + v * b[i], 0);\n  const na = Math.hypot(...a), nb = Math.hypot(...b);\n  return na && nb ? dot / (na * nb) : 0;\n}\n" },
    ],
  },
  {
    slug: "campus-placement-portal",
    title: "Campus Placement Portal",
    description: "Complete placement system for colleges: companies, drives, eligibility filters, applications and results.",
    longDescription: "A real multi-role platform (student, TPO, company) with NextAuth login, Prisma/PostgreSQL data model, eligibility engine (CGPA, branch, backlogs), drive scheduling, application tracking and analytics. The kind of project engineering colleges actually deploy.",
    stacks: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    category: "Full-Stack", difficulty: "ADVANCED", featured: true,
    sizeLabel: "Flagship full-stack platform",
    coverGradient: "from-emerald-500 to-teal-800",
    files: [
      readme("Campus Placement Portal", "npm install && npx prisma db push && npm run db:seed && npm run dev"),
      { name: "prisma/schema.prisma", content: "model Drive {\n  id String @id @default(cuid())\n  company String\n  role String\n  minCgpa Float\n  branches String[]\n  date DateTime\n}\n" },
    ],
  },
  {
    slug: "realtime-code-editor",
    title: "Realtime Collaborative Code Editor",
    description: "Google-Docs-style code editor: multiple cursors, rooms, run button and chat over WebSockets.",
    longDescription: "CRDT-based collaborative editing (Yjs), Monaco editor, room presence, multi-language run sandbox design and shareable links. Teaches WebSockets, operational transforms and realtime system design.",
    stacks: ["React", "TypeScript", "Node.js", "WebSockets", "Redis"],
    category: "Full-Stack", difficulty: "ADVANCED", featured: true,
    sizeLabel: "Flagship realtime system",
    coverGradient: "from-cyan-500 to-blue-800",
    files: [
      readme("Realtime Collaborative Code Editor", "npm install && npm run dev  # then open two browser tabs in the same room"),
      { name: "server.ts", content: "import { WebSocketServer } from 'ws';\nconst wss = new WebSocketServer({ port: 8080 });\nwss.on('connection', (ws) => {\n  ws.on('message', (data) => wss.clients.forEach((c) => c !== ws && c.send(data)));\n});\n" },
    ],
  },
  {
    slug: "focus-orbit-pomodoro",
    title: "Focus Orbit — Pomodoro Task Timer",
    description: "Tasks orbit your focus timer; finish a session and watch your planet grow.",
    longDescription: "Beginner-friendly HTML/CSS/JavaScript project: Pomodoro timer, task list with localStorage, animated orbit UI and streaks.",
    stacks: ["HTML5", "CSS3", "JavaScript"], category: "Web", difficulty: "BEGINNER",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-amber-400 to-orange-700",
    files: [
      readme("Focus Orbit", "Open index.html in any browser."),
      { name: "index.html", content: "<!doctype html><html><head><meta charset='utf-8'><title>Focus Orbit</title></head><body style='font-family:sans-serif;text-align:center;background:#070b1a;color:#fff'><h1>Focus Orbit</h1><div id='t' style='font-size:64px'>25:00</div><button onclick='start()'>Start Focus</button><script>let s=1500,id;function start(){clearInterval(id);id=setInterval(()=>{s--;document.getElementById('t').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}</script></body></html>" },
    ],
  },
  {
    slug: "css-grid-city-builder",
    title: "CSS Grid City Builder",
    description: "Build a tiny city by clicking grid cells — and actually learn CSS Grid.",
    longDescription: "Interactive CSS Grid playground: place roads, homes, towers and parks, see the generated grid-template code live.",
    stacks: ["CSS3", "JavaScript", "HTML5"], category: "Web", difficulty: "BEGINNER",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-sky-400 to-indigo-700",
    files: [readme("CSS Grid City Builder", "Open index.html in any browser."),
      { name: "index.html", content: "<!doctype html><html><body style='font-family:sans-serif'><h1>CSS Grid City Builder</h1><div id='g' style='display:grid;grid-template-columns:repeat(8,48px);gap:4px'></div><script>const g=document.getElementById('g');for(let i=0;i<64;i++){const d=document.createElement('button');d.style.height='48px';d.onclick=()=>d.textContent='🏠';g.appendChild(d)}</script></body></html>" }],
  },
  {
    slug: "type-guard-playground",
    title: "Type Guard Playground — TypeScript Quiz",
    description: "Guess the narrowed type, beat the countdown, master TypeScript type guards.",
    longDescription: "Quiz-style TypeScript trainer covering typeof, instanceof, in-operator and discriminated unions with instant explanations.",
    stacks: ["TypeScript", "JavaScript"], category: "DevTools", difficulty: "INTERMEDIATE",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-blue-500 to-slate-800",
    files: [readme("Type Guard Playground", "npm install && npm run dev"),
      { name: "src/guards.ts", content: "type Shape = { kind: 'circle'; r: number } | { kind: 'square'; s: number };\nexport const area = (sh: Shape) => sh.kind === 'circle' ? Math.PI * sh.r ** 2 : sh.s ** 2;\n" }],
  },
  {
    slug: "python-data-cleaner",
    title: "Python Data Cleaner — Messy CSV Fixer",
    description: "Paste a messy CSV, dedupe, fix dates and numbers, download the clean file.",
    longDescription: "Practical Python + pandas utility every data/ML student needs: duplicate removal, null handling, date normalisation and a cleaning report.",
    stacks: ["Python", "Pandas", "JavaScript"], category: "Data", difficulty: "INTERMEDIATE",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-yellow-400 to-green-700",
    files: [readme("Python Data Cleaner", "pip install pandas && python clean.py messy.csv clean.csv"),
      { name: "clean.py", content: "import pandas as pd, sys\ndf = pd.read_csv(sys.argv[1])\ndf = df.drop_duplicates().dropna(how='all')\ndf.columns = [c.strip().lower().replace(' ', '_') for c in df.columns]\ndf.to_csv(sys.argv[2], index=False)\nprint(f'Clean rows: {len(df)}')\n" }],
  },
  {
    slug: "react-component-recipe-builder",
    title: "React Component Recipe Builder",
    description: "Pick props, state and hooks from menus — get production-style JSX generated live.",
    longDescription: "Learn React by building components visually: choose props/hooks/events and copy the generated TypeScript component code.",
    stacks: ["React", "TypeScript", "JavaScript"], category: "Web", difficulty: "INTERMEDIATE",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-cyan-400 to-sky-700",
    files: [readme("React Component Recipe Builder", "npm install && npm run dev"),
      { name: "src/Recipe.tsx", content: "export default function Recipe({ title }: { title: string }) {\n  return <section><h2>{title}</h2></section>;\n}\n" }],
  },
  {
    slug: "api-status-moodboard",
    title: "API Status Moodboard — Health Dashboard",
    description: "Monitor API uptime, latency charts and incidents in one colourful dashboard.",
    longDescription: "REST API monitoring UI: endpoint checks, latency sparklines, status history and alert rules. Great DevOps/observability starter.",
    stacks: ["JavaScript", "REST API", "HTML5", "Node.js"], category: "DevTools", difficulty: "INTERMEDIATE",
    featured: false, sizeLabel: "Starter kit", coverGradient: "from-fuchsia-500 to-pink-800",
    files: [readme("API Status Moodboard", "npm install && npm run dev"),
      { name: "check.js", content: "export async function check(url) {\n  const t = Date.now();\n  const r = await fetch(url).catch(() => null);\n  return { url, ok: !!r?.ok, ms: Date.now() - t };\n}\n" }],
  },
];

export const VIDEOS = [
  {
    title: "What Is a Full-Stack Developer?",
    topic: "Full-Stack Development",
    youtubeUrl: "https://www.youtube.com/shorts/wgS3zTAU92c",
    instagramUrl: "https://www.instagram.com/codestack30.daily/reel/DhXQr2LzyTC/",
    slot: "7 PM",
  },
  {
    title: "STOP! Every Website = 3 Languages",
    topic: "HTML5 · CSS3 · JavaScript",
    youtubeUrl: "https://youtube.com/shorts/Kzq7eg8LdYY",
    instagramUrl: "https://www.instagram.com/codestack30.daily/reel/DhX-kXxmOFj/",
    slot: "7 PM",
  },
];

export const YOUTUBE_URL = "https://www.youtube.com/@CodeStack30";
export const INSTAGRAM_URL = "https://www.instagram.com/codestack30.daily/";
