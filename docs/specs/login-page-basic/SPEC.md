# SPEC

## 1. Background

The product currently lacks a dedicated login experience for the new portal prototype. Stakeholders need a working page to demonstrate the flow and validate UX copy before wiring it to the real authentication backend. This effort delivers a single-page login experience with inline feedback while relying on a mocked authentication service.

## 2. Goals

- Provide a focused login screen that accepts an email and password, then shows success or failure inline without navigation.
- Simulate backend authentication using a local mock so UX can be tested without infrastructure.
- Establish clear messaging, validation, and loading behavior to serve as reference for future integrations.

## 3. Non-goals

- Integrating with a real authentication API or handling tokens/sessions.
- Supporting registration, password reset, multi-factor flows, or "remember me" functionality.
- Handling localization, theming, or accessibility beyond standard semantic markup noted below.

## 4. Scope

- One standalone page (`LoginPage`) hosting a `LoginForm` component with two fields (email, password) and a Login button.
- Inline alerts for both success (stay on page) and generic failure messaging.
- `authService` module that mocks login behavior with configurable static credentials and simulated latency (~500 ms).
- Basic accessibility support: labeled inputs, alerts using `role="status"` / `role="alert"`.

Out of scope for this iteration: routing, persistent storage, analytics events, localization, and responsive layout refinements beyond default styles.

## 5. User Flows

1. **Initial load**
   - Page renders title/branding (optional) and the login form with disabled submit button until inputs are non-empty.
2. **Successful login**
   - User enters email + password values that match mock credentials.
   - Clicks Login → button enters loading state (disabled, text "Logging in…" or spinner).
   - Mock resolves `success=true`; UI shows inline success banner (e.g., "登录成功"), clears password field, keeps email, removes loading state, remains on page.
3. **Failed login**
   - User enters credentials not matching mock set.
   - After submit, loading ends with `success=false`; UI shows generic error banner ("登录失败，请重试"), focuses email field for quick correction, leaves fields enabled for retry.

## 6. Business Rules

- Both email and password fields are required; button stays disabled until both contain non-empty strings (no format validation for now).
- Mock credential set defaults to `demo@example.com` / `demo`; may be extended via configuration but must remain local-only.
- Success keeps the user on the same page; no redirects or token handling occur.
- Error messaging is intentionally generic and does not reveal which field failed.
- Loading state prevents duplicate submissions by disabling the button until the promise resolves.
- Password field is cleared after each attempt (success or failure) for safety; email persists to aid edits.

## 7. Technical Impact

- Introduces `docs/specs/login-page-basic/SPEC.md` and future code modules: `LoginPage`, `LoginForm`, `authService`, and shared `Alert` component (or reuse existing if available).
- No backend changes; the mock service lives client-side and can later be swapped with real API wiring while keeping UI unchanged.
- Minimal dependency footprint (vanilla React/Vue/etc. per host app); no new third-party libraries anticipated.

## 8. Acceptance Criteria

- With empty inputs, Login button is disabled and receives aria-disabled state.
- With only one field filled, button remains disabled.
- Entering `demo@example.com` / `demo`, clicking Login shows loading state, then success banner, clears password, leaves page stationary.
- Entering any other combination produces the generic error banner, re-enables button, and focuses email field.
- Clicking Login repeatedly during loading does not trigger multiple mock requests.
- Alerts are dismissible or auto-dismiss within ~5 seconds, and use appropriate accessibility roles.
- `authService.login` unit tests cover both success and failure paths.

## 9. Open Questions

1. Final copy and language support for success banner → confirmed "登录成功" for this iteration.
2. Alert behavior → auto-dismiss only (no manual close button).
3. Additional mock credentials → only default `demo@example.com` / `demo` required for demos.

## 10. Implementation Notes

- `authService.login({ email, password })` returns a promise resolving `{ success: boolean, message?: string }`; when `success` is false it rejects or resolves with `success:false` plus default error message for flexibility.
- Simulate latency with `setTimeout` (~500 ms) inside the mock to exercise loading UI.
- Keep alert component generic for reuse; pass `variant="success" | "error"` plus message text, with optional dismiss callback.
- Tests: manual checklist above plus unit tests for `authService`; consider lightweight component tests verifying button-disable logic and banner rendering.
- Future integration will replace the mock with real API logic but maintain the function signature so UI code remains untouched.
