# Can you spot the error on a $240 invoice?

The order says **10 cases × $24**. The receiving team counted **10 cases**. The invoice says **240 units × $1**. The totals agree. Would your workflow flag it?

Each case holds 12 units. Only 120 units arrived at an agreed $2 each. The supplier billed twice the quantity at half the price. The two errors cancel out on the invoice total.

[Compare the three records in the interactive demo](https://bolivar-invoice-check.galacticninja.chatgpt.site/?utm_source=github#demo)

## Run the four examples

Use a recent Node.js installation with built-in tests. From this directory run

```sh
node check.cjs
node --test check.test.cjs
```

The sample uses no dependencies, network calls or API keys. Input lives in `examples.json`. Compare the result with `expected.json`.

| Case | Expected result | Why |
|---|---|---|
| Same total | defect | Quantity and price disagree |
| Matching records | pass | 120 units at $2 each |
| Missing pack size | needs_review | The unit conversion is unknown |
| Partial delivery | defect | The vendor billed 120 units and 96 arrived |

## Free three-way invoice matching CSV exercise

Four fictional bills show $240 each. Compare PO, receipt and billed units before checking the answers. A blank pack size means unknown. A match never authorizes payment.

- [Practice CSV](exercise/Invoice-Practice.csv)
- [Separate answer key CSV](exercise/Invoice-Answer-Key.csv)
- [Worked guide and interactive demo](https://bolivar-invoice-check.galacticninja.chatgpt.site/learn/equal-total?utm_source=github#csv-exercise)

The four cases are single-item USD examples with no prior invoices, credits, returns or tax. No upload, live API, or credentials.

## Same SKU on two purchase order lines at different prices

A $300 invoice can hide a $60 overcharge on one line and a $60 undercharge on another. Compare the invoice and goods receipt by purchase order line reference (`po_line_ref`), not SKU or row order. If a reference is missing, send the SKU group to review instead of guessing.

- [Four fictional JSON cases with expected results](exercise/Duplicate-SKU-Cases.json)
- [Worked example](https://bolivar-invoice-check.galacticninja.chatgpt.site/learn/duplicate-sku?utm_source=github)

These are static test cases. The single-line Node.js sample above does not run this exercise.

## Experimental n8n workflow

[Download the unchanged workflow JSON](Invoice-Check-n8n.json) for the four fictional examples. Command-line import and execution passed on n8n 2.50.15. Browser editor import remains unverified. The workflow is inactive and uses no credentials or network requests. This is not an n8n marketplace listing.

## Scope

This teaching example handles one USD product, whole cases and units, integer cents, no prior invoices and one conversion per order. It caps billable quantity at the smaller of ordered and received quantities. It allows partial billing within that balance. It uses integer multiplication for price comparison.

Use only the fictional records. The example cannot approve payments, read invoices, resolve credits, manage state across runs or verify tax rules. The hosted demo offers no production API. This example has no telemetry. The web demo has separate optional measurement.

[See the proposed prices and register interest](https://bolivar-invoice-check.galacticninja.chatgpt.site/?utm_source=github#pricing). No charge or follow-up email.
