# FileSure review · proposed requirements

Written after the exploratory prototype. The first ZIP preserves that draft. This document uses the brief relayed by Sakha. Samir requested an SDLC process. The choices below are proposals awaiting his review.

## 1 · Requirements gathering and analysis

A user checking a list needs to locate bad entries quickly and understand what each identifier reveals. FileSure evaluates the working page, design reasoning, testing and authentic AI collaboration. Samir needs a small codebase he can explain and demonstrate independently.

The core task is line-by-line format checking and decoding. A format match cannot establish registration or current status. The available sources disagree on some historical ownership labels and do not establish an exhaustive code list.

Constraints include a roughly three-hour scope, free hosting and a deadline of 27 December 2026 at 23:59 IST. Keep inputs local and dependencies minimal. Public release needs Samir’s privacy review and confirmation of the destinations.

## 2 · Draft software requirements specification

| ID | Requirement and observable acceptance criterion |
|---|---|
| F1 | Accept pasted lines. Skip blanks, normalize ASCII case and outer whitespace, preserve duplicate rows and original line numbers. |
| F2 | Check the six CIN fields. L17110MH1973PLC019786 returns Company, Listed, Maharashtra, 1973 and Public limited. Report each malformed field when boundaries are clear. Otherwise explain expected lengths. |
| F3 | AAA-1234 returns LLP with listing, state and year unavailable and company type inapplicable. AAA1234 identifies the missing hyphen. |
| F4 | Distinguish syntax from registration. Show unmapped codes as unknown and disputed FLC as ambiguous. Link to official resources separately. |
| F5 | Empty input prompts for an entry. A 5,000-character line fails individually. Over 500 nonblank entries or 100,000 characters triggers a batch message without partial results. |
| N1 | At 320, 768 and 1440 CSS pixels, results fit without page overflow. Controls have labels, keyboard operation and text status independent of colour. |
| N2 | Input stays in memory. Render pasted strings as text. Checking makes no external requests. |

Review questions for Samir — Should an unfamiliar alphabetic code pass with a warning? Is comparing rows more useful than a detailed single-record view? Which sample or error would you change?

## 3 · Proposed design

Use a table for comparison and labeled cards below 951 pixels. A single-record layout provides more explanation but makes comparing a batch harder. Keep the interface separate from the parser. Form → batch limits → normalized numbered lines → CIN or LLPIN component checks → decoded fields or issues → summary and rows. Editing clears stale results.

## 4–6 · Implementation, verification and release

The prototype already implements the proposed flow. The interim revision limits changes to source notes, labels and regression checks. Review before wider changes. See TESTS.md for measured coverage. After sign-off, review the isolated repository and actual chat exports for secrets, confirm destinations, publish only the site folder on a free host and retest the live URL. Samir must supply authentic chat share links and his own demo video. No submission is authorized.

## Iteration 3 · Approved safeguard

F6 — Preserve any existing text when Try sample is attempted. Empty input must support loading and checking the five examples. Clearing or editing removes previous results. This approval covers sample protection only.

## Iteration 4 · Proposed for user review

F7 — Filter by format outcome while preserving line numbers. Empty views prevent export. Editing resets filters and removes export access.
F8 — Export visible rows locally in CSV with formula protection. Show CIN industry digits and state evidence separately from registration.
