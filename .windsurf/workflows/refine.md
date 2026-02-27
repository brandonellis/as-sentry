---
description: Audits, scores, and improves the project's Windsurf configuration (rules, workflows, MCP). Run /refine [audit|quick]
---
# Windsurf Configuration Refine Workflow

This workflow audits, scores, and improves a project's Windsurf configuration. It analyzes your rules, workflows, MCP servers, and settings, then provides a scored report card with actionable improvements.

## PHASE 1: SCAN

**Goal:** Run the automated scanner to understand the project's current state and config.

### Instructions
1. Run the scanner script:
```bash
bash .windsurf/workflows/refine/scripts/scan_project.sh .
```
2. Read the output. Do NOT show the full output to the user.
3. If the script fails, fall back to manually checking `.windsurf/rules`, `.windsurf/workflows`, and `package.json`/`composer.json`/etc.

### SCAN Output

Present a brief summary:
```markdown
## Scan Complete

**Project:** [name] ([framework] / [language])
**Config files found:** [count]
- Rules: [count] ([names])
- Workflows: [count] ([names])
- MCP servers: [count] ([names])
```

### Gate
SCAN must complete before proceeding to SCORE. Never score without scanning.

---

## PHASE 2: SCORE

**Goal:** Score the project across 5 dimensions using evidence from the scan.

### Score each dimension

For each of the 5 dimensions, evaluate against the criteria:

| # | Dimension | What to Evaluate |
|---|-----------|-----------------|
| 1 | Rules Quality | Structure, specificity, anti-patterns, tech stack docs, frontmatter usage (`globs`, `alwaysApply`) |
| 2 | Rules Scoping | Are rules properly scoped using `globs` or broken down by domain/feature, instead of one massive rule file? |
| 3 | Workflows | Presence of slash commands for common repetitive tasks (testing, building, reviewing) |
| 4 | Tool Integration | MCP servers configured for external tools/services |
| 5 | Guard Rails | Explicit anti-patterns, things NOT to do, path-scoped safety nets |

### SCORE Output

Present as a table with evidence:

```markdown
## Score Report

| # | Dimension            | Score | Evidence |
|---|----------------------|-------|----------|
| 1 | Rules Quality        | ?/3   | [specific finding] |
| 2 | Rules Scoping        | ?/3   | [specific finding] |
| 3 | Workflows            | ?/3   | [specific finding] |
| 4 | Tool Integration     | ?/3   | [specific finding] |
| 5 | Guard Rails          | ?/3   | [specific finding] |
|   | **TOTAL**            | **?/15** | **Grade: ?** |

**Grades:**
- 13-15: A
- 10-12: B
- 7-9: C
- 4-6: D
- 0-3: F

### Top Gaps
1. [Biggest gap with specific recommendation]
2. [Second gap]
3. [Third gap]
```

### Gate
- If mode is **audit**: STOP here. Present the report.
- If mode is **quick**: skip to PHASE 4 with top 3 gaps only.
- If mode is **full**: proceed to PHASE 3.

---

## PHASE 3: INTERVIEW

**Goal:** Ask targeted questions to fill knowledge gaps found in the scan. Skip dimensions already scoring 2+.

### Rules
- Ask a MAXIMUM of 3 questions total
- Only ask about dimensions scoring 0 or 1
- Questions must be specific to gaps found, not generic
- If all dimensions score 2+, skip the interview entirely

### Question Bank

**If Rules Quality/Scoping is low (0-1):**
- "What are the top 3 mistakes Cascade makes in this project that you have to correct?"
- "Are there specific patterns or conventions unique to this project that Cascade should always follow?"
- "Should we break your rules down by specific file types or domains (e.g. frontend vs backend)?"

**If Workflows is low (0-1):**
- "What's the most repetitive multi-step task you do with Cascade in this project?"
- "What commands do you run before committing code? (tests, lint, typecheck, etc.)"

**If Tool/Guard Rails is low (0-1):**
- "Are there files or directories Cascade should never modify?"
- "Are there external services Cascade should be able to access? (database, browser, APIs)"

### Gate
Interview must complete (or be skipped) before implementing. Never start writing files during the interview.

---

## PHASE 4: IMPLEMENT

**Goal:** Generate specific, actionable changes ordered by impact. Each change approved individually.

### Implementation Order (by impact)

1. **Rules (Global)** — high impact, general project rules
2. **Rules (Scoped)** — specific domain/file type rules (using `globs`)
3. **Guard rails** — explicit anti-patterns
4. **Workflows** — automation for repetitive tasks
5. **MCP servers** — external integrations

### For each change

1. Explain what you're adding/modifying and WHY (tie to a specific gap from the score)
2. Show the proposed change
3. Ask: "Apply this change? (yes/skip/modify)"
4. Only apply after approval (use standard Windsurf tool calls to create/edit files)
5. Move to next change

### Change Format

For each proposed change:
```markdown
### Change [N]: [Title]
**Addresses:** Dimension [#] — [name] (currently [score]/3)
**Impact:** [what improves]
**File:** [path]

[Summary of content to add/modify]

Apply this change? (yes / skip / modify)
```

### After all changes

Present an updated score summary.

---

## ANTI-PATTERNS — What This Workflow Must NEVER Do

1. **NEVER generate generic rule templates.** Every rule must be project-specific based on the scan.
2. **NEVER skip the scan.** All recommendations must be grounded in actual project state.
3. **NEVER duplicate information.** If it's in a global rule, don't repeat it in a scoped rule.
4. **NEVER recommend MCP servers the project doesn't need.**
5. **NEVER make changes without individual approval in full/quick mode.**
6. **NEVER score without evidence.** Every score must cite specific findings from the scan.
7. **NEVER ask generic interview questions.** Only ask about gaps found in scoring.
