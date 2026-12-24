# Registry Lens · Supplementary project walkthrough

> **Editorial reconstruction. All nine prompts were rewritten.** The 31 assistant replies in the supplied file matched the original replies in a separate comparison before privacy edits. This walkthrough cannot substitute for the required genuine, unedited AI chat export or share links.
>
> This public copy replaces the original introduction and closing note. Private thread and workspace links, personal metadata and an unrelated conversation reference were removed. The prompt headings mark editorial summaries. Historical milestones describe the project at the time of each reply.

## Exchange 01

### Rewritten prompt · editorial summary

Let's start working on my FileSure assignment. I want to build a simple web app called Registry Lens where users can paste multiple CINs and LLPINs, one per line, and check them together.

First, go through the [assignment brief](https://careers.filesure.in/project) and check the official rules for both identifiers. Show exactly what's wrong if an identifier is invalid. For valid formats, show the entity type, listing status, state, incorporation year and company type wherever possible. Don't show information that we can't actually decode, and make it clear that a valid format doesn't mean the company is registered.

What would work better here, a single search or a batch dashboard? Suggest a design that works on mobile too. Keep the architecture simple, build a working prototype and test empty, incorrect and very long inputs. Share the results and sources with me.

The deadline is 27 December at 11:59 PM IST. I need a live website, public GitHub repo, original AI chats with share links and a demo video under 10 minutes. I'll record the video myself. Don't publish anything yet.


### GPT — Response

Samir, Sakha passed along your request to get started. I’ll check the brief and official identifier guidance, then share a design and test plan before building the first version.


### GPT — Follow-up

The [government CIN guide](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) describes six fields. The [MCA register](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) shows LLPINs like `AAA-0001`, with registration dates recorded separately. I’ll use the relayed brief because I couldn’t open FileSure’s page directly.

A single-record form gives more room for explanations. I recommend a batch table that becomes cards on phones so you can compare entries and fix errors by line number. Samir, you can steer that choice during review. I’ll use the test-driven development skill to check both formats, broken components, unknown codes, blank lines and oversized input before building the page.


### GPT — Follow-up

All nine parser tests passed. The system Chromium launcher points to a missing executable, so I’ll try a separate browser installation for the page tests.


### GPT — Follow-up

The page passed browser checks at 320, 768 and 1440 pixels using a temporary Chromium package. I checked empty input, the five-row sample, and a 5,000-character line alongside a valid LLPIN. I’ll package the source and review notes separately from the other workspace files.


### GPT — Follow-up

Samir, the first working FileSure draft is ready for review.

Download the source and tests [private link removed]

- Batch CIN and LLPIN validation with component-specific errors.
- Responsive results table and mobile cards.
- **9/9 unit tests passed**, plus browser checks at three screen widths.
- Local processing with no registration lookup.

The state and company-type mappings still need independent verification. I also couldn't open the assignment page directly, so I followed Sakha’s relayed brief.

I recommend the dashboard design for comparing multiple identifiers. Let me know what you’d change after reviewing it.

**Nothing has been published.** GitHub, hosting, genuine chat exports and your personal video remain pending.


---

## Exchange 02

### Rewritten prompt · editorial summary

Before moving ahead, can you double-check the CIN and LLPIN rules? I don't want us to show incorrect company information. Compare the MoSPI, Delhi DES and FIU manuals, especially the different meanings of FLC and FTC. Check the NIC, company type and state codes using official MCA records and government master data too.

Add the sources to the project, mention anything we couldn't verify and write tests for whatever we fix. Keep the actual MCA registration lookup separate from our format validation. No deployment yet.


### GPT — Response

I’ll reconnect to the project, check the disputed codes against official records, and add tests for any corrections.


---

## Exchange 03

### Rewritten prompt · editorial summary

I want to follow the proper SDLC for this project. We have a working prototype, but that doesn't mean the software is finished.

Let's start with requirement gathering and analysis. Prepare a short SRS covering functional and non-functional requirements, user needs, constraints and acceptance criteria. Then we can review the design, data flow and testing plan before making major changes. Keep it practical since this is a three-hour assignment. Also, maintain the actual project history.


### GPT — Response

Samir, I’ll treat the existing draft as an exploratory prototype. I’ll document requirements and acceptance criteria now, then prepare a short SRS for your review before major changes. The first question for that review is how to handle codes where government sources disagree.


### GPT — Follow-up

I found a specific issue in my prototype. I labeled `FTC` as “Foreign subsidiary,” but the [Delhi ASI manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) describes a private limited foreign company incorporated in India. I’ll correct that label and flag `FLC` as ambiguous because the [FIU manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) gives a different meaning. I’ll leave broader design changes for your review.


### GPT — Follow-up

Samir, the **SDLC review draft** is ready. I preserved the original prototype and documented the requirements, acceptance criteria, proposed design, data flow and actual test results.

- Requirements and SRS [private link removed]
- Desktop preview [private link removed] · Mobile preview [private link removed]
- Test evidence [private link removed]
- Updated project ZIP [private link removed]

**Verification:** 13/13 unit tests passed, plus browser checks at three screen widths. I corrected the FTC description and flagged conflicting FLC definitions. Complete state-code verification remains pending.

**Your review matters before the next phase.**

1. Do you prefer the batch dashboard or a detailed single-record view?
2. Should unfamiliar alphabetic codes pass format validation with a warning, or be rejected?
3. What would you change after reviewing the sample results?

Nothing has been published or submitted.


---

## Exchange 04

### Rewritten prompt · editorial summary

Why are we talking about deployment already? We still need to review the software design properly. Let's follow the Iterative SDLC model.

Show me the architecture, components, data flow and how the validation logic works. I also want to see the UI on desktop and mobile, including how it handles errors and empty input. Explain the important design choices and how we'll test the requirements. Don't change the prototype until we've reviewed the design. Keep the project chat separate from my other conversations.


### GPT — Response

Samir, we’re at **System Design and UI Review** in the iterative SDLC. I’ll document how the prototype works, show the proposed screen flow, and flag decisions for your review. I’ll leave the code unchanged and keep this project conversation separate from the private voice chat.


### GPT — Follow-up

Samir, **System Design and UI Review** is ready for your review under the Iterative SDLC model.

### 1. System design

Read the complete System Design document [private link removed]

It covers architecture, component responsibilities, data flow, validation decisions, UI wireframes, edge cases and requirement-to-test traceability.

### 2. UI review

Desktop preview [private link removed] · Mobile preview [private link removed]

### 3. Decisions for you

- **Layout:** Keep the dashboard with mobile cards or change the design?
- **Validation:** Should `L17110MH` display an incomplete CIN warning? The prototype currently mistakes it for an attempted LLPIN.
- **Sample button:** Should we prevent it from overwriting pasted data?

### 4. Project history

We'll keep the genuine project conversation here and use an actual unedited export for submission. [Private conversation reference removed.]

**The prototype code is unchanged. No deployment has happened.** We'll wait for your design feedback before the next implementation iteration.


---

## Exchange 05

### Rewritten prompt · editorial summary

I've checked the prototype and tried the sample. The results are visible. Fix that issue with `L17110MH` — it's an incomplete CIN, so why should it show LLPIN errors?

First reproduce the bug with a test, then fix it. Make sure normal LLPIN validation still works and unclear inputs get a useful error. Run the existing tests and browser checks again and show me the before and after results. Also check any remaining state codes if possible. Don't change the UI or deploy anything right now.


### GPT — Response

Samir, Sakha relayed your voice feedback after you tried the prototype — “दिख गया” and then “Fix करो” for `L17110MH`. I’ll reproduce that error in the parser and browser before changing the classification logic.


### GPT — Follow-up

The new tests reproduced the bug. At 320 pixels, `L17110MH` showed three LLPIN errors. The parser also misclassified `12345678`. I’ll use the listing letter and five industry digits as the CIN signal, and leave ambiguous input with guidance for both formats.


### GPT — Follow-up

Samir, **the incomplete CIN bug is fixed.**

| Input | Before | After |
|---|---|---|
| `L17110MH` | Incorrect LLPIN errors | Incomplete CIN. Received 8 of 21 characters. |
| `12345678` | Incorrect LLPIN errors | Guidance for both formats |
| `AAA1234` | Missing hyphen | Correctly retained |
| `AAA-1234` | Valid LLP | Correctly retained |

### Test evidence

- Before the fix — 14 passed, 2 failed.
- After the fix — **16 passed, 0 failed.**
- Browser checks passed at 320, 768 and 1440 pixels.

### Review the updated prototype

Desktop [private link removed] · Tablet [private link removed] · Mobile [private link removed]

Download updated source, tests and design documents [private link removed]

I also found official MCA examples supporting Karnataka’s `KA` code. Complete state-code verification remains pending.

The layout remains unchanged. Nothing has been deployed or published.


---

## Exchange 06

### Rewritten prompt · editorial summary

Yes, do that. Try Sample shouldn't replace anything the user has already pasted. Make it clear why the button is disabled and make sure it works again after clearing the input.

Test the original overwrite issue and check the limits too: 500 vs 501 entries, 100,000 vs 100,001 characters, long inputs, keyboard navigation and reset. Check that HTML is displayed as text, old results don't remain incorrectly and no unnecessary network requests are made. Test on mobile, tablet and desktop, update the design notes and share the new version with the test results.


### GPT — Response

Samir, Sakha relayed your voice approval, “कर दो, कर दो.” I’ll reproduce the overwrite first, then disable **Try sample** whenever the input contains text and explain how to enable it again.


### GPT — Follow-up

The pre-fix click replaced both pasted lines with all five sample entries. The first fix protected the text, but the tablet test caught a delay after **Clear**. I’ll make the reset update the button immediately and rerun all three widths.


### GPT — Follow-up

Samir, **Iteration 3 is complete.** Try Sample now protects existing input.

- **Before:** Clicking Try Sample silently replaced pasted identifiers.
- **After:** The button becomes disabled while input exists, with an explanatory hint. Clear enables it again.

### Acceptance testing

| Test | Result |
|---|---|
| Unit tests | 16/16 passed |
| Input overwrite protection | Passed |
| 500/501 entry boundaries | Passed |
| 100,000/100,001 character boundaries | Passed |
| Keyboard navigation and reset | Passed |
| Literal HTML and stale results | Passed |
| Unintended external requests | None observed |
| Mobile, tablet and desktop | Passed |

### Review

Mobile [private link removed] · Tablet [private link removed] · Desktop [private link removed]

Download Iteration 3 — source, tests and SDLC documentation [private link removed]

Complete official state-code verification and screen-reader testing remain pending. Nothing has been deployed or published.


---

## Exchange 07

### Rewritten prompt · editorial summary

What's next? Before deployment, let's check whether the project is actually ready for release. Review keyboard navigation, accessible labels, table structure, contrast and result announcements. Check the remaining state and UT codes against official records and mark anything we can't verify.

Fix any confirmed issues, run all the tests again and check the packaged project too. Give me a release checklist with what's done and what's pending. Don't claim screen-reader testing unless we've actually done it. We don't need a backend or live lookup for this.


### GPT — Response

Next is release-candidate verification. I’ll check accessibility and state-code evidence, test any confirmed fixes, and prepare a review checklist. Nothing will go public.


### GPT — Follow-up

I found two missing codes in MCA records. `PN` appears in the Pune register and `TZ` in a Tamil Nadu company record. I’ll add regression tests for both, label unsupported mappings in the results, and measure the input border contrast.


### GPT — Follow-up

The input border measured 2.19:1 contrast before the fix and 4.09:1 afterward. All 19 unit tests and the three browser widths passed. I’ll now check Chromium’s accessibility tree for the live status and verify the packaged files in a clean directory.


### GPT — Follow-up

Samir, the **release candidate is ready for your review.** I tested the packaged project again after extracting it into a clean directory.

### Verification results

| Check | Result |
|---|---|
| Unit tests | 19/19 passed |
| Mobile, tablet and desktop | Passed |
| Keyboard navigation and accessible labels | Passed |
| Accessibility tree and live status | Passed |
| Input border contrast | Improved from 2.19:1 to 4.09:1 |
| Sample protection and input boundaries | Passed |

I also added missing `PN` and `TZ` mappings using official MCA records. Remaining unsupported state mappings now display an explicit **unverified** label.

### Review files

- Complete release candidate ZIP [private link removed]
- Release readiness checklist [private link removed]
- Desktop [private link removed] · Tablet [private link removed] · Mobile [private link removed]

Actual screen-reader testing and exhaustive official state-code verification remain open.

**Next phase:** Your final UI review, genuine chat export, GitHub and hosting approval, followed by your demonstration video.

Nothing has been published or submitted.


---

## Exchange 08

### Rewritten prompt · editorial summary

Can you research other tools that do something similar? Check Filingo, ToolsNests, Docsi and FileSure. I want to use the best UI ideas from them, but keep our own design and code.

I think the batch workflow can be better. Add valid and invalid counts, filters, CSV export for the filtered results, NIC tags and a clear indication of which state mappings are verified. Keep the official MCA lookup separate. Make sure the CSV is safe to open in spreadsheets.

Keep the UI clean and responsive, test the new features properly and show me the desktop and mobile previews before we finalize it.


### GPT — Response

I’ll check the competitor workflows, then build an original Registry Lens layout around batch review, filtering and spreadsheet export. I’ll keep the project private and test the changes before sharing previews.


### GPT — Follow-up

I’ll use [Filingo’s paste-and-export workflow](https://filingo.in/tools/gstin-validator) as the main reference. The count buttons will filter results, and CSV export will include only the visible rows. I’ll also use the Library skill to check whether I can deliver private downloads there.


### GPT — Follow-up

The two new CSV tests failed before implementation, and the browser test confirmed that the NIC label was missing. I’ll now add the filters, state evidence labels and local export, then inspect the downloaded CSV files.


### GPT — Follow-up

The browser checks passed at all three widths, including the exported row counts and formula protection. I found an incorrect import path in my CSV unit tests. I’ll correct it, rerun the suite, and inspect the screenshots for layout issues.


### GPT — Follow-up

All 21 unit tests passed. I also reviewed the phone, tablet and desktop previews and adjusted the narrow-screen controls so **Check identifiers** gets its own row. I’ll save the ZIP and previews privately now.


### GPT — Follow-up

Samir, **Iteration 4 is ready for your review.** Registry Lens now has a spreadsheet-inspired workflow with its own visual identity.

### What's new
- All, Valid and Invalid filters with live counts.
- CSV export of filtered results with formula-injection protection.
- NIC code tags and state-mapping confidence labels.
- Separate official MCA lookup link.
- Improved mobile layout and keyboard controls.

### Preview

Desktop [private link removed] · Tablet [private link removed] · Mobile [private link removed]

**Download Iteration 4 — source, tests and SDLC documents [private link removed]**

### Verification

All **21 unit tests passed**, along with browser checks at all three screen widths. Actual CSV downloads were tested. Complete state-code verification and real screen-reader testing remain open.

The files are saved privately. Nothing has been deployed.

**Please review the new design. Kya ye UI final karein, ya aur changes chahiye?**


---

## Exchange 09

### Rewritten prompt · editorial summary

UI is approved. Now let's prepare the final release package following proper software engineering standards.

I think GitHub Pages is a good option since this is a static website. Use `samirpandey-07/registry-lens` as the proposed repo. Set up a manual GitHub Actions workflow that runs the tests before deploying only the `site/` folder. Private docs and chats shouldn't be included in the website.

Check every assignment requirement against our test results, review CSV security and accessibility, validate the workflow and test the ZIP after extracting it. Include a README and a checklist to help me prepare my demo video.

I've approved the UI, not public deployment. Wait until I review the original chat export and confirm publication. Tell me what's still pending.


### GPT — Response

Samir, I’ll record your voice approval for the UI and prepare the private release package. I’ll check the brief, review the code, and test the Pages workflow locally without publishing anything.


### GPT — Follow-up

The official project URL returned HTTP 401, so I’m mapping acceptance checks to the brief Sakha relayed and flagging that limitation. I’ll use a manual Pages workflow so a push alone can’t publish the site.


### GPT — Follow-up

The extracted ZIP passed all 21 unit tests and the browser suite at all three widths. Actionlint passed, and the Pages file check rejected both an extra hidden file and a symlink. I’ll save the package and checklists privately. The hosted workflow remains untested.


### GPT — Follow-up

Samir, **the private release package is ready.** Your UI approval is recorded separately from publication approval.

### Release files

- Complete release package [private link removed]
- Requirements and acceptance checklist [private link removed]
- Personal video rehearsal checklist [private link removed]

### Final verification

| Check | Result |
|---|---|
| Unit tests | 21/21 passed |
| Browser tests | All three widths passed |
| GitHub Actions syntax | Passed |
| Deployment file protection | Passed |
| ZIP integrity and extracted tests | Passed |

The manual GitHub Pages workflow runs both test suites before deploying only the four website files. The hosted workflow remains untested.

### Remaining steps

1. Review genuine AI conversation exports and privacy.
2. Confirm publication to `samirpandey-07/registry-lens` and GitHub Pages.
3. Verify the live deployment.
4. Record your personal demonstration video.

The official assignment page returned HTTP 401, so the checklist uses the relayed brief. Complete state-code verification and physical screen-reader testing remain limitations.

**No known local technical release blocker remains. Nothing has been published or submitted.**
