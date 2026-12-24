# FileSure release candidate · Local review only

## Verification checklist

- [x] F1–F6. Node passed 21/21 cases including CSV tests. Three new tests initially failed for PN, TZ and unmarked estimates. Browser checks covered all prior flows in TESTS.md plus state confidence labels.
- [x] N1. Chromium at 320, 768 and 1440 CSS pixels exposed the named textbox, three named buttons, named results table and seven column headers. The status changed with results and its accessibility tree properties were polite and atomic. Keyboard checks covered Tab, Enter, Clear and sample protection.
- [x] Sampled normal text pairs met 4.5 to 1. The textarea border against its fill rose from 2.19 to 4.09 to 1. The regression threshold is 3 to 1. See contrast.py for the sampled selectors.
- [x] N2. Browser tests observed local assets only through the input, sample, reset and boundary flows. Literal markup remained text. No registry connection or persistence was added.
- [ ] Actual screen reader speech, physical devices and other browser engines remain untested. These checks do not establish full accessibility conformance.
- [ ] Review the remaining state estimates. A format pass does not establish registration, status or an address.

## State evidence

| Code | Evidence and scope |
|---|---|
| MH | [Delhi ASI guide](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) explicitly identifies Maharashtra. |
| KA | [Bengaluru ROC list](https://www.mca.gov.in/Ministry/pdf/RocBanglore7_01112017.pdf#page=5) supports Karnataka by example. |
| PN | [Pune ROC notice](https://www.mca.gov.in/Ministry/pdf/ROCPuneSTK5Notice_24072018.pdf#page=23) includes U74999PN2010PTC135932, supporting Maharashtra. |
| TZ | [MCA order](https://www.mca.gov.in/bin/dms/getdocument?mds=Q4RGy22taSkdvCvkHlHVDw%253D%253D&type=open#page=1) places U17111TZ1993PTC004480 in Tirupur, Tamil Nadu. |
| UR | [Uttarakhand transmission corporation document](https://cdnbbsr.s3waas.gov.in/s311a4820477a26a04ef9eb23f8e37977f/uploads/2025/09/202509042130364294.pdf) gives U40101UR2004GOI028675. |

Examples support individual associations. They do not form an exhaustive official codebook. Every other mapped state or UT displays its code and “unverified”. Unmapped codes display “Unknown”. Historical jurisdictions and aliases may differ. The Gazette OPC example supports the ownership code only.

## Before release

- [ ] Samir reviews the interface, remaining uncertainty and exact public GitHub and free hosting destinations. Inspect the isolated files for sensitive content.
- [ ] Collect complete genuine project chat exports as Markdown under ai-chats/ and corresponding share links. Review before sharing. Keep unrelated private conversations separate.
- [ ] After authorization, publish the isolated project and host only site/. Retest the live URL and verify public links.
- [ ] Samir records his own face, screen and voice within ten minutes. Include the demo, personal design reasoning, code explanation and an AI error he actually identified.
- [ ] Samir reviews all four deliverables before submission.
