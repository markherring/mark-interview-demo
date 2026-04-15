# Setup Prompt

Copy the prompt below into Claude (or any LLM). Paste your resume when it asks. It will generate the core files you need to get your interview agent running.

---

## The Prompt

```
I'm setting up an AI interview agent that represents me in interview contexts. I need you to help me fill in the content files. Here's what I need:

STEP 1: I'll paste my resume. From it, generate:

1. **identity.md** — My professional identity file with these sections:
   - Basic Information (name, location, LinkedIn — leave email and phone as placeholders)
   - Technical Strengths (3-5 bullet points based on my resume)
   - Professional Background (2-3 sentence career summary, then a results paragraph with specific numbers from my resume)
   - Core Values & Working Style (infer 4-6 values from my career pattern)
   - Communication Style (4-5 bullets — ask me to adjust if the tone is wrong)
   - What Excites Me About Work (3-4 bullet points)
   - Career Goals (role, product type, what matters most, team size, location, style)

2. **career-background.md** — A standard answer for "walk me through your background" with:
   - Question variants (3-4 ways this gets asked)
   - My answer in first person, covering only my 2-3 most recent roles with specific metrics
   - Key metrics section summarizing the numbers

3. **Suggested standard answer topics** — Based on my resume, recommend 5-8 interview questions I should have prepared answers for. For each one, tell me why it matters for my profile specifically.

STEP 2: I'll give you a company name and job description. Generate:

4. **company context file** — With these sections:
   - Company Overview (table format: website, founded, HQ, employees, revenue, funding, category)
   - Core Product (what they build, key capabilities)
   - Competitive Landscape (table: competitor, strength, vs this company)
   - Role Target (top problems to solve, what they need in this role)
   - Why I'm Excited (3-5 bullet points connecting my experience to their specific situation)
   - Key Talking Points (4-6 statements I want the agent to weave into responses)

Format everything in markdown. Use the same heading structure I described. Write in first person for the answer files. Be specific — use real numbers from my resume, not vague summaries.

Ready? Here's my resume:
```

---

## After Running the Prompt

1. Save the identity file to `core/identity.md`
2. Save the career background answer to `core/standard_answers/career-background.md`
3. Use the suggested topics to create more standard answers (copy `_template.md` for each)
4. Save the company file to `companies/company_name.md`
5. Run `python agent/cli.py` and test it

## Adding More Standard Answers

For each topic the prompt suggested, you can follow up with:

```
Write a standard answer file for "[topic]" using the same format as the career background file. Use specific examples from my resume. Write in first person as I would say it in an interview.
```

## Adding More Companies

For each new company, paste the job description and say:

```
Generate a company context file for [Company Name] using the same format as before. Here's the job description: [paste JD]
```

One markdown file, no code changes. The agent picks it up automatically.
