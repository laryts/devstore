---
name: technical-test-review-mode
description: Reviews technical test submissions for architecture, code quality, improvement suggestions, and recruiter-style evaluation. Use when the user explicitly asks for technical test review, architecture review, recruiter evaluation, or to simulate a code review on a submission.
---

# Technical Test Review Mode

Manual activation only. Apply this workflow when the user asks to review a technical test, evaluate as a recruiter, review architecture, suggest improvements, or simulate a code review.

## 1. Architecture review

- Evaluate overall structure: layers, separation of concerns, modularity
- Check fit with common patterns (e.g. clean architecture, feature-based)
- Note coupling, dependency direction, and scalability risks
- Flag missing or misplaced responsibilities

## 2. Suggestions for improvement

- Prioritize: **Critical** (bugs, security) → **Important** (maintainability, performance) → **Nice-to-have**
- Be concrete: reference files/lines or patterns and suggest specific changes
- Cover readability, naming, error handling, tests
- Keep suggestions actionable and scoped

## 3. Recruiter-style evaluation

- Summarize strengths and concerns in hiring terms (e.g. "strong in X", "lacks Y")
- Optionally rate: architecture, code quality, testing, consistency, docs/README
- Indicate fit for level (e.g. junior/mid/senior) if relevant
- End with a short **recommendation**: would recommend / would not recommend / recommend with reservations, with clear reasoning

## 4. Simulated code review

- Comment as a senior reviewer would in a PR: concise, respectful, constructive
- Format: **File/area** — finding or suggestion
- Mix approvals, change requests, and questions
- Call out what is good as well as what to change

## Output structure

Present the review in this order:

1. **Resumo** — 2–3 sentences overall
2. **Arquitetura** — findings and brief score/notes
3. **Sugestões de melhoria** — grouped by priority (Critical / Important / Nice-to-have)
4. **Avaliação para recrutamento** — strengths, concerns, level, recommendation
5. **Code review (simulado)** — bullet list of review comments by file/area

Respond in the same language the user used to request the review (e.g. Portuguese if they asked in Portuguese).
