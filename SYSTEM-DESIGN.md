# FileSure · System design and UI review

**Iterative SDLC · Pending Samir’s review.** This design follows the exploratory prototype and [draft SRS](REVIEW.md). It records the current behavior and proposed next iteration separately.

## Architecture and data flow

A static host serves four files. The browser handles each batch locally.

| Component | Responsibility |
|---|---|
| index.html | Labeled form, guide, live status, responsive results and source links |
| csv.mjs | Quote cells and serialize visible rows locally. |
| app.mjs | Handle sample, submit, edit and clear actions. Render untrusted values as text and count outcomes. |
| check.mjs | Enforce limits, preserve line numbers, check components and map known codes. No DOM dependency. |

Paste → Check → batch(text) → numbered rows → check each row → summary and results. Each row carries its original line number, normalized identifier and errors. A successful row adds entity, listing, state, year and type. A batch error discards partial output. Source links open separately from validation. No database or registry request is needed for format checks. This keeps entries local but cannot establish registration or refresh code lists automatically.

## Validation decision tree

1. Over 100,000 UTF-16 units? Stop and show the limit. Split on line breaks, trim, skip blanks, keep duplicates and uppercase ASCII letters. Zero entries or over 500? Show one batch error.
2. For each remaining line, use the following branches.
   - **21 characters** → CIN. Check L/U, five industry digits, two state letters, four year digits, three ownership letters and six registration digits. Year must be nonzero through the current UTC year. Show all failed components.
   - **8 characters or short LLP-like input** → check three letters, hyphen at position four and four digits. For AAA1234 report the missing hyphen. LLPIN alone cannot supply listing, state or year.
   - **Other lengths** → explain the expected lengths and continue. Truncate long values for display only.
3. On a structural match, decode recognized fields. Unknown codes pass syntax with an unknown label. FLC is explicitly ambiguous. This avoids rejecting unfamiliar historical codes, but a plausible typo can pass.

**Review risk** — The prototype treats every eight-character string as an attempted LLPIN. A truncated CIN such as L17110MH gets misleading hyphen advice. Proposed change for review — recognize a CIN-like prefix and report the received length and expected 21 characters. Use a neutral format hint when intent is unclear.

## Screen and interactions

~~~text
Desktop                                 Phone
CIN & LLPIN checker                     CIN & LLPIN checker
Format-only notice                      Format-only notice
[ Multiline input  ] [ Format guide ]   [ Multiline input ]
[ Check ] [ Sample ] [ Clear ]          [ Check ] [ Sample ] [ Clear ]
                                        [ Format guide ]
3 valid · 2 invalid                     3 valid · 2 invalid
Line / ID | Format | Entity | ...       [ 4 · AAA1234     ]
4 AAA1234 | Invalid | Missing hyphen    [ Invalid         ]
                                        [ Add hyphen at 4 ]
[ Sources and limitations ]             [ Sources and limitations ]
~~~

The table supports comparison. At 950 px and below, labeled cards trade vertical space for readable fields. Initially show a prompt. Check announces totals or focuses input on a batch error. Editing removes stale results. Clear resets input and output. Sample currently replaces pasted text immediately. Proposed safeguard — offer Sample only when the input is empty. For mobile review, consider a collapsible guide to bring errors closer to the input.

## Traceability and review

| SRS | Prototype evidence | Next review or test |
|---|---|---|
| F1 | Case, spaces, duplicates and blank lines tested | Preserve pasted work when trying samples |
| F2–F3 | CIN, six failures, LLP and missing separator tested | Truncated CIN and arbitrary eight-character input |
| F4 | Unknown state, FLC, FTC and OPC tested | Review warning policy and provisional state mappings |
| F5 | Empty, 501 entries, oversized batch and long line tested | Exact 500 and 100,000 boundaries |
| N1 | Browser width checks at 320, 768 and 1440 px | Keyboard, screen reader and mobile layout review |
| N2 | Local processing and text rendering inspected | Verify network isolation and literal HTML input in browser |

[Prototype test record](TESTS.md) covers 13 unit cases and three browser widths. Proposed changes remain unimplemented. Samir reviews the layout, classification and sample behavior before the next build. Record actual feedback in the project conversation, revise the design, then test the agreed changes. Deployment requires separate approval after privacy and destination review.

## Iteration 1 · Classification update after review

The incomplete CIN fix was authorized separately. For fewer than 21 characters, L or U followed by five digits now takes priority. Short LLPIN candidates require a hyphen at position four, three letters followed by a digit, or three letters and a separator followed by four digits. Other ambiguous short entries get both format hints. This supersedes the eight-character shortcut described above. Sample behavior and layout remain unchanged.

## Iteration 3 · Protect pasted input

F6 supersedes the sample replacement behavior above. The button is disabled for any text, including whitespace, with a visible explanation linked by aria-describedby. A handler also checks the actual field before writing. Returning to an empty field enables the button. Native reset uses the textarea default value immediately. Sample loading moves focus back to the input and submits the demo through the same form. This avoids a confirmation dialog while making Clear an explicit user action.

Traceability — browser.py covers F1 and F6 through an exact string comparison and stale row checks, F5 at both batch limits, N1 with keyboard navigation and three viewport widths, and N2 through literal markup and a request allowlist. Screen reader testing remains open.

## Iteration 4 · Batch review design

Following Samir’s request for the strongest competitor workflow, adapt the column paste and spreadsheet output in [Filingo](https://filingo.in/tools/gstin-validator) and the clear search hierarchy of [FileSure](https://www.filesure.in/search). Registry Lens retains its own branding and local scope. [ToolsNests](https://www.toolsnests.com/tools/din-cin-parser) and [Docsi](https://docsi.si/tools/cin-decoder/) are comparison references. No competitor code or assets are used.

Input and guide → counted filters → visible results → local CSV. Keep original line numbers and display raw five-digit NIC codes without guessing an industry description. Only state mappings have source confidence badges. Keep the external MCA link separate. Clear cached results on edit and prevent exporting an empty view.
