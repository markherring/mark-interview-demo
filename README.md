# AI Interview Agent

An AI agent that represents you in interview contexts. Hiring managers ask questions and get authentic, company-specific responses based on your real experience, in your voice.

**Built by a CMO, not an engineer.** I built this with Claude Code to prepare for executive interviews. The architecture is simple: markdown files for your content, Python for the engine, Next.js for the web interface. No database, no framework bloat. Just flat files that go directly into Claude's context window.

## What It Does

- **Answers as you.** Loads your career history, standard answers, and communication style. Responds to interview questions in your voice, not a generic chatbot voice.
- **Company-specific.** Each company gets its own context file with research, talking points, and role details. The agent blends your answers with company context automatically.
- **Add a company in minutes.** One markdown file. The agent handles the rest.
- **Two interfaces.** CLI for testing, Next.js web app for production (deployed on Vercel with password-protected company URLs).

## Architecture

```
interview-agent/
├── core/                          # Your identity (reusable across companies)
│   ├── identity.md                # Background, skills, values, communication style
│   ├── standard_answers/          # Prepared responses to common interview questions
│   │   ├── brand_strategy.md      # Example: how you approach brand/positioning
│   │   ├── technical-background.md # Example: your technical credibility story
│   │   └── _template.md           # Template for adding new answers
│   └── reference/                 # Deep-dive docs for follow-up questions
│       ├── expanded-work-history.md
│       └── ai-skills.md
│
├── companies/                     # One file per target company
│   ├── acme_analytics.md          # Company research + your fit + talking points
│   ├── nova_labs.md               # Same structure, different company
│   └── _template.md               # Template for adding new companies
│
├── agent/                         # The engine
│   ├── engine.py                  # Context loading, prompt assembly, Claude API
│   ├── cli.py                     # Terminal interface for testing
│   └── system_prompt.md           # Master prompt template with placeholders
│
├── web/                           # Next.js web interface
│   ├── app/                       # Pages and API routes
│   └── components/                # UI components (header, chat, password gate)
│
├── requirements.txt
├── .env.example
└── README.md
```

**Key principle:** Your identity and standard answers live in `core/` and work across every company. Company files are lightweight context that the agent blends in. Adding a new company does not require touching your core content.

## How It Works

1. **Context loading.** The engine reads your identity, all standard answers, and the selected company context.
2. **Prompt assembly.** Everything gets combined into a system prompt with response rules (word limits, formatting, tone).
3. **Conversation.** The interviewer asks a question. The agent checks your standard answers for relevant material, pulls in company context, and responds in your voice.
4. **Blending.** If someone asks "How do you approach brand strategy?", the agent uses your `brand_strategy.md` answer and weaves in the specific company's market, competitors, and challenges.

## Fastest Path: Use the Setup Prompt

Don't want to fill in every file manually? See **[SETUP-PROMPT.md](SETUP-PROMPT.md)**. Paste your resume into Claude, and it generates your identity file, a career background answer, and a company context file. You go from fork to working agent in about 30 minutes.

## Quick Start

### 1. Install

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Set Up API Key

```bash
cp .env.example .env
# Add your Anthropic API key to .env
```

### 3. Add Your Content

1. Edit `core/identity.md` with your background, skills, and career goals
2. Add standard answers by copying `core/standard_answers/_template.md`
3. Create company files by copying `companies/_template.md`

The example files (Acme Analytics, Nova Labs) show the format with fictional content. Replace with your own.

### 4. Run

```bash
# CLI (for testing)
python agent/cli.py

# Web interface
cd web && npm install && npm run dev
```

## Adding a Company

1. Copy `companies/_template.md` to `companies/new_company.md`
2. Fill in: company overview, competitive landscape, role details, why you are excited, talking points
3. Run the CLI. Your new company appears in the list.

That is it. No code changes needed.

## Adding a Standard Answer

1. Copy `core/standard_answers/_template.md` to `core/standard_answers/your_topic.md`
2. Write your answer in first person, as you would actually say it
3. The agent loads it automatically

**Topics worth covering:** 90-day plan, career background, hiring priorities, diagnostic methodology, technical credibility, leadership style, biggest failure, why you are looking.

## Design Decisions

**Markdown, not a database.** Content goes directly into Claude's context window. No retrieval layer, no embeddings, no vector search. Just files. This means you can edit an answer in any text editor and the agent picks it up immediately.

**Simple prompt engineering.** The system prompt enforces response rules: 150-250 words, bold label + one sentence per point, no filler. This keeps the agent concise and interview-ready instead of dumping everything it knows.

**Password-protected company URLs.** The web interface uses per-company passwords so you can share a specific link with a hiring manager without exposing other companies.

## Project Philosophy

This project intentionally avoids over-engineering. It is flat markdown files + Python + a Next.js frontend. Why?

1. **Easy to edit.** Open a markdown file, change it, done.
2. **Fast to add companies.** Copy a file, fill it in, run.
3. **Version controllable.** Track changes with git.
4. **Easy to review.** See exactly what the agent knows about you.
5. **No vendor lock-in.** Switch from Claude to any LLM by changing one API call.

The goal is not to pass a Turing test. It is to give hiring managers an authentic preview of how you think, grounded in your real experience.

## License

MIT. Use however you want.
