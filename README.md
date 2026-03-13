# NeuralPrep — AI Placement Academy

A complete tri-domain placement preparation platform for:
- 🧠 **AI & Data Science**
- 📊 **AI & Data Analytics**
- 🤖 **AI & Robotics**

## Features (per track)
- Adaptive MCQ quizzes with timed questions + explanations
- Aptitude & reasoning tests
- Mock interview simulator with AI-powered feedback (Claude API)
- Spaced-repetition flashcards
- Performance analytics & skill proficiency
- Leaderboard

---

## 🚀 Deploy on Vercel (3 steps)

### Option A — Vercel CLI
```bash
npm i -g vercel
cd neuralprep
vercel
# follow prompts, select "public" as root directory → done!
```

### Option B — Vercel Dashboard (drag & drop)
1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New Project"** → **"Import"** → drag the `neuralprep` folder
3. Set **Root Directory** to `public`
4. Click **Deploy** ✅

### Option C — GitHub → Vercel (auto-deploy)
1. Push this folder to a GitHub repo
2. In Vercel dashboard → Import from GitHub
3. Set **Root Directory** to `public`
4. Deploy — future pushes auto-deploy

---

## 🖥️ Run Locally
```bash
cd neuralprep
# Option 1: Python (zero setup)
cd public && python3 -m http.server 3000
# Open http://localhost:3000

# Option 2: Node
npm install && npm run dev
# Open http://localhost:3000
```

---

## Project Structure
```
neuralprep/
├── public/
│   ├── index.html    ← Main app (HTML + CSS)
│   ├── data.js       ← All track configs, question banks, flashcards
│   └── app.js        ← All application logic
├── vercel.json       ← Vercel deployment config
├── package.json
└── README.md
```

---

## AI Feedback (Mock Interview)
The mock interview section uses the **Anthropic Claude API** to evaluate answers.
- It calls `https://api.anthropic.com/v1/messages` directly from the browser
- Works out of the box in the Claude.ai preview environment
- For standalone hosting: see [Anthropic API docs](https://docs.anthropic.com) to set up a proxy

---

## Customisation
- **Add questions**: Edit `QB` object in `public/data.js`
- **Add interview questions**: Edit `IQS` object in `public/data.js`
- **Add flashcards**: Edit `FC_DECKS` object in `public/data.js`
- **Change track colors**: Edit `TRACKS[id].acc` in `public/data.js`
