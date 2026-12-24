# Registry Lens
See [release checklist and current state evidence](RELEASE.md). This supersedes earlier provisional mapping notes.

Local FileSure review draft. From this folder run `python -m http.server 8000 --bind 127.0.0.1 --directory site` and open http://127.0.0.1:8000. Only site/ is required for hosting. No runtime dependencies, storage, analytics or registry requests.

Run `node --test` (tested on Node 24). For UI checks install Python Playwright and its Chromium browser then run `python browser.py`. CHROMIUM can specify an alternate executable.

## Decisions to review

A single-record view leaves room for detailed explanations. This draft uses a comparison table with stacked mobile rows because the task accepts batches. app.mjs renders plain text, clears stale results and links errors to input lines. check.mjs normalizes ASCII case and outer whitespace, skips blank lines and preserves duplicates. Batch limits bound rendering work. Wrong lengths are ambiguous, so generic lengths are reported unless a short entry resembles an LLPIN. A nonzero year no later than the current UTC year is a plausibility check. No NIC, issuance or cross-field checks.

[Government ASI manual §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) documents CIN field boundaries, L/U, MH, PLC and PTC. [MCA LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) provides examples of domestic LLPINs with separate dates. This is example evidence, not an exhaustive specification. Other state and ownership mappings are provisional and need independent review. Unmapped alphabetic codes pass syntax and appear as unknown. Foreign LLP identifiers are outside scope.

## Before publication

Review sample results and rules against the original brief. Export full genuine unedited task conversations from editor history or a chat export extension into ai-chats/ and collect share links. Review privacy before sharing. Never reconstruct exchanges. Isolate this folder from the surrounding repository. Confirm exact repository and host before publishing. Samir records his own face, voice and screen within ten minutes, covering demo, his design reasoning, code and a genuine AI mistake he identified.

## Source review after the prototype

See [requirements and design](REVIEW.md) and [test evidence](TESTS.md).

The [Delhi DES manual, p. 24](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) and [MoSPI instructions, p. 4](https://www.mospi.gov.in/sites/default/files/publication_reports/instruction_for_filling_part-I-II_ASI_Schd16-17.pdf#page=4) give historical ownership labels. MoSPI sometimes redirects to an archive. FTC follows the ASI description. FLC denotes a foreign public limited company incorporated in India in ASI, while [FIU-IND, p. 70](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) associates it with financial leasing. The checker explicitly flags this conflict. Other historical labels are simplified ASI descriptions.

The [Gazette of India, July 2025](https://egazette.gov.in/WriteReadData/2025/264804.pdf#page=30) pairs U01252JK2024OPC016011 with an OPC company name. This corroborates OPC usage. The [Company Master Data portal](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data) did not yield a complete independently verified state mapping. MH is explicit in ASI. Other mappings remain provisional. See [MCA incorporation guidance](https://mca.gov.in/content/mca/global/en/help-faq/faqs/company-services/incorporation/spiceplus-linked-filings.html) for industry context and [MCA Find CIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) for a separate search. No live record query is performed.

## State evidence update

The [MCA Bengaluru ROC list, p. 5](https://www.mca.gov.in/Ministry/pdf/RocBanglore7_01112017.pdf#page=5) includes U99999KA1942PLC000866 and U65993KA1901PLC000873. This supports KA for Karnataka by example. MH is explicitly documented in ASI. Treat the remaining state mappings and aliases as provisional pending a complete official cross-check.

## Iteration 4

Select All, Valid or Invalid to change the visible rows. Export CSV saves the visible selection as UTF-8 with a BOM and CRLF. Identifiers are normalized. Each field is quoted and internal quotes are doubled. Formula-like values receive a leading apostrophe. Import the NIC column as text to preserve leading zeros. Treat downloaded files as private. Use V4=1 when running browser.py to capture sample screens.

## GitHub Pages runbook

The site uses relative module paths. Run from the repository root with Node 24 and Python 3.12.

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install playwright==1.62.0
python -m playwright install chromium
node --test check.test.mjs
python browser.py
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Use http://127.0.0.1:8000/ for review. Linux CI installs Chromium system dependencies too. Tests assume Python assertions are enabled.

After publication approval and privacy review, use a separate repository with these project files at its root, including the hidden .github folder. Never push the surrounding workspace or local review folder. Select GitHub Actions as the Pages source in Settings → Pages. In Actions choose Verify and publish Registry Lens → Run workflow on main. This manual run publishes on success. A push alone does not trigger it. Restrict the github-pages environment to main and review the selected commit before dispatch.

The verify job runs both suites and checks the four public files before upload. Only the dependent deployment job receives Pages write and identity token permissions. Use the URL in the successful deployment. Verify the sample, Invalid filter and downloaded CSV from a signed-out browser. Confirm that README.md and ai-chats/ are absent from the website. Files committed to a public repository remain visible through GitHub. For rollback, restore the last reviewed revision on main and repeat verification and dispatch.

[GitHub Pages workflow reference](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

[Supplementary walkthrough](docs/supplemental/walkthrough.md) contains rewritten prompts. Genuine chat exports remain pending.
