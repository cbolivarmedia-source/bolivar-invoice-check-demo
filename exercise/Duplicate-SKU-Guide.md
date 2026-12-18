# The invoice totals $300. Can you spot two pricing errors?

A buyer orders the same bolt twice on purchase order PO100. The supplier agreed to different prices for the two lines. The warehouse receives all 20 bolts. Nobody has billed for them before.

| PO line | SKU | Received and billed | Agreed unit price | Invoiced unit price | Difference |
|---|---|---:|---:|---:|---:|
| 10 | BOLT7 | 10 | $12 | $18 | +$60 |
| 20 | BOLT7 | 10 | $18 | $12 | −$60 |
| Total | | 20 | | | $0 |

The purchase order totals $120 + $180. The invoice totals $180 + $120. Even the average price of $15 per bolt looks right. Grouping by SKU hides the swap.

Match each invoice line to the purchase order and receipt using its PO line reference. Line 10 is $60 over and line 20 is $60 under. Flag both for reconciliation. The net difference is zero, so this example demonstrates an error without claiming any cash savings.

## Try four independent variations

Start each time with the original order, full receipts and the correct invoice prices. Change only the detail in the second column.

| Case | Change | Expected finding |
|---|---|---|
| reversed | Put invoice line 20 first, keeping references and prices together | Pass. Row order has no effect. |
| swapped | Exchange the two invoice prices, keeping references in place | Flag both unit prices, as shown above. |
| missing | Remove the first invoice line’s PO reference | Request review. A price alone cannot establish which line was billed. |
| short_receipt | Record eight received on line 20 while ten are billed | Flag line 20 for two units beyond the receipt, worth $36 at the agreed price. |

All four examples are fictional and use USD. A pass covers the tested quantities and prices only. Payment still requires independent approval.

[Read the worked example](https://bolivar-invoice-check.galacticninja.chatgpt.site/learn/duplicate-sku?utm_source=github) or [download the cases](Duplicate-SKU-Cases.json). The public Node teaching script covers a different, single-line exercise and does not execute these cases.
