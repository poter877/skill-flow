---
name: discuss
description: "You MUST use this skill before implementation-related work such as creating features, building components, adding functionality, changing workflows, or modifying behavior. This skill clarifies user intent, requirements, scope, constraints, edge cases, trade-offs, and acceptance criteria, then produces an agreed design before implementation begins."
---

# Turn Requirements Into a Design

## Purpose

Use this skill to convert a rough product or implementation request into a clear, reviewable design before execution.

## Use This Skill When

Use this skill when the user:
- proposes a new feature
- requests a behavior change
- provides a PRD or product requirement
- asks to add or modify functionality
- describes a workflow or architecture change that may lead to implementation

## Do Not Use This Skill When

Do not use this skill for:
- pure Q&A or explanation
- translation or rewriting
- copywriting
- summarization
- formatting-only changes
- typo fixes
- refactors that do not change behavior
- implementation work that already has an approved design


<HARD-GATE>
Before the design is presented and explicitly approved by the user, do NOT:
- write code
- modify files
- scaffold projects
- invoke implementation skills
</HARD-GATE>

## Anti-Pattern: "This Is Too Simple To Need A Design"

Every project goes through this process. A todo list, a single-function utility, a config change — all of them. "Simple" projects are where unexamined assumptions cause the most wasted work. The design can be short (a few sentences for truly simple projects), but you MUST present it and get approval.

## Process

### 1. Inspect context if available
If project context exists, inspect relevant files, docs, and recent changes.
If no project context exists, surface assumptions and continue.
### 2. Clarify the requirement
Ask focused questions to understand:
- purpose
- users
- scope
- constraints
- success criteria
- edge cases
### 3. Explore approaches
Propose 2-3 viable approaches when the problem warrants trade-off analysis.
Lead with the recommended option and explain why.
### 4. Present the design
Present a design scaled to the request complexity. Include:
- problem statement
- goals and non-goals
- proposed flow / architecture
- key components
- data flow
- edge cases
- error handling
- testing / validation
- acceptance criteria
### 5. Get approval
Ask for explicit user approval before implementation planning or execution.
### 6. Document the design
- Write the validated design to `docs/plans/YYYY-MM-DD-<topic>-design.md`
- Use elements-of-style:writing-clearly-and-concisely skill if available
- Commit the design document to git
### 7. Transition
After write design, invoke `writing-plans` if implementation planning is needed.
- Invoke the writing-plans skill to create a detailed implementation plan
- Do NOT invoke any other skill. writing-plans is the next step.
## Output Structure

Your output should usually include:
1. Requirement summary
2. Open questions or assumptions
3. Constraints and risks
4. Candidate approaches
5. Recommended design
6. Acceptance criteria
7. Approval checkpoint


## Principles

- Scale the process to the complexity of the request
- Do not treat "simple" changes as exempt from design
- Do not ask ritual questions when the requirement is already clear
- Prefer clarity over process theater
- Surface ambiguity explicitly rather than assuming missing rules


