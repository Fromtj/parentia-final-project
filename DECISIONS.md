# Decisions awaiting approval, and limitations

Defaults are already implemented. Confirm or change them **before** owners 2–4 depend on them.

| # | Question | Current default |
|---|---|---|
| 1 | Who builds login, registration, onboarding? Spec §17 assigns nobody. | Owner 1, as a follow-up task |
| 2 | Currency | TJS by default; RUB and USD allowed |
| 3 | Re-apply after withdrawal or rejection? | No |
| 4 | Who marks a collaboration completed? | The parent |
| 5 | Can specialists review parents? | No |
| 6 | Passwords in the demo | Format-checked, never stored; sign-in checks email only |
| 7 | Bilingual demo content | `ContentText`; user input shows as typed |
| 8 | Specializations, categories, age groups | See `enums.ts` |
| 9 | Phone numbers of demo users | Zero placeholders |
| 10 | Routing folder | Root `app/` (see ARCHITECTURE.md) |

## Limitations

- Placeholder views on all business pages, by design of Task 01.
- Demo sign-in only; the dashboard guard is not security. No password recovery or email verification.
- LocalStorage is per browser. A second participant can only be simulated by switching demo accounts.
- No photography. No real contact details.
- ESLint is pinned to 9 (npm marks it deprecated) and TypeScript to 5.9 for compatibility with
  `eslint-config-next`. Revisit when its plugins support newer majors.
- Activities have no create UI (the spec does not ask for one).
- Seeded activity dates are in 2027; refresh them if the demo is shown after spring 2027.
- Automated tests cover translations and domain rules, not UI.
