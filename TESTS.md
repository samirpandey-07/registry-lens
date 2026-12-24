# Local review evidence

The prototype passed nine parser tests. Adding four cases produced 11 passes and two failures before editing the labels. FLC showed as unknown and FTC was labeled a foreign subsidiary. After correction, node --test passed all 13 cases including the Gazette OPC record and rejection of 501 entries.

Python Playwright exercised the locally served page in Chromium at 320, 768 and 1440 CSS pixels. All three passed the empty form prompt, five-row sample (3 valid and 2 invalid), mixed long input (1 valid and 1 invalid), OPC, FLC and FTC output, five source links in the expanded panel and page overflow checks.

This is an automated local run. External link availability, real devices, assistive technology, complete state-code accuracy and public hosting remain unverified.

## Iteration 1 · Truncated CIN

Before editing check.mjs, the expanded suite passed 14 tests and failed 2. The 320 px browser check stopped on L17110MH with “LLPIN prefix requires three letters. Insert a hyphen at position 4. LLPIN suffix requires four digits.”

After the change, node --test passed all 16 tests. Chromium at 320, 768 and 1440 px passed the earlier checks and the following mixed batch through Check identifiers. Each run reported 1 valid and 3 invalid without horizontal page overflow.

| Input | Observed outcome |
|---|---|
| L17110MH | Incomplete CIN. Received 8 of 21 characters. |
| 12345678 | Guidance for both CIN and LLPIN lengths |
| AAA1234 | Insert a hyphen at position 4. |
| AAA-1234 | Valid LLP format |

Set REVIEW_CAPTURE=1 when running browser.py to save full-page review images in the project’s parent directory.

## Iteration 3 · Sample protection

Before implementation, a pointer click at 320 px replaced the two input lines AAA-9876 and L17110MH with all five demo entries. The exact string assertion failed. The first implementation passed at 320 px but failed the immediate reset assertion at 768 px. Replacing a delayed update with a synchronous reset based on the field default resolved it.

Final local run — 16/16 Node tests passed. Chromium passed at 320, 768 and 1440 px.

- Pointer click preserved spaces, newline and identifiers. Keyboard Tab and Enter checked data, skipped disabled Sample, cleared input and reloaded the demo on empty input (3 valid, 2 invalid). Edits and reset removed stale rows.
- 500 entries produced 500 rows. 501 produced a batch error with zero rows. 100,000 ASCII characters produced one invalid row. 100,001 produced a batch error with zero rows. A 5,000-character line beside a valid LLPIN produced one invalid and one valid row.
- Literal `<B>TEXT</B>` remained visible without creating a bold element. Each page requested only the local document and two local JavaScript modules. No source link was followed.

Use GUARD_CAPTURE=1 when running browser.py for the three protected-input screenshots.

## Iteration 4 · Review and CSV

Before implementation, the CSV module was absent and the browser failed on the NIC label. The initial unit import also required correction to use site/csv.mjs. The final suite includes 21 Node tests. Browser checks at 320, 768 and 1440 px parse the actual downloads for Invalid (2), Valid (3) and All (5), checking column counts, original invalid line numbers, a quoted formula-like entry, empty views and edit reset. The request allowlist now includes csv.mjs. No desktop spreadsheet application or screen reader was exercised.
