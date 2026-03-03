# TASKS

## Phase 1: Foundations

- [x] Confirm existing UI library components (inputs, button, alert) to reuse or document need for new ones.
- [x] Define mock credential constants and configuration location (e.g., `src/config/mockAuth.ts`).
- [x] Align on success/error copy and alert auto-dismiss decision (resolve SPEC open questions #1-#2).

## Phase 2: Backend / Core Logic

- [x] Implement `authService.login({ email, password })` with promise-based mock, latency simulation, and configurable credentials.
- [x] Write unit tests for `authService` covering success, failure, and latency behavior.
- [x] Document service contract for future real API replacement (README or inline docblock).

## Phase 3: Frontend / Integration

- [x] Scaffold `LoginPage` view with layout shell and optional branding.
- [x] Build `LoginForm` component: manage controlled inputs, non-empty validation states, submit handler, and loading state.
- [x] Integrate `authService` call, success/error handling, password clearing, and focus management on error.
- [x] Implement or reuse `Alert` component with `role="status"/"alert"`, dismiss behavior, and styling consistent with guidelines.
- [x] Write component tests (RTL/Cypress component) verifying button disable logic, loading state, success/failure alerts, and password clearing.
- [x] Add route/entry point in app navigation or storybook demo for QA access.

## Phase 4: Verification

- [x] Execute manual checklist from SPEC (empty inputs, partial inputs, success, failure, double-click, accessibility spot check).
- [x] Capture screenshots/video for stakeholder review showing success/error states.
- [x] Update SPEC/TECH-PLAN with resolved open questions (e.g., final copy) and mark TASKS as completed.
- [x] Prepare rollout notes and mention mock-only limitation in release log.

## Dependencies

- Phase 2 depends on Phase 1 decisions (copy, alert behavior).
- Phase 3 depends on completed mock service (Phase 2) and alert component availability from Phase 1.
- Phase 4 depends on all prior phases being done.

## Open Risks

- Final wording/auto-dismiss behavior unresolved—could block UI until product confirms.
- Lack of existing Alert component may increase scope; need product/design alignment for interim styling.
- Mock credentials might leak into non-demo environments if not isolated—ensure dev/staging separation.
