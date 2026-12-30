---
title: "Understand revenue"
group: guides
slug: guides/understand-revenue
summary: "Compare revenue and purchases across your marketing channels."
---

# Understand revenue

Revenue helps you see which channels contribute to the business. Open a product with recorded payments, choose a date range, and check the active filters before comparing results.

## Read revenue by channel

The **Revenue by channel** card combines a revenue trend with a breakdown of revenue and purchase counts. Start with **Source**, or choose another view such as **Channel** or **Campaign**.

[![Revenue card with the Revenue and Purchases columns outlined and a callout explaining that these are channel totals, not individual visitor journeys.](../images/10-revenue-channels.png)](../images/10-revenue-channels.png)

*Revenue and purchase counts are grouped by the channel label carried by the checkout. Select the image to view it at full size.*

Each payment is grouped by the channel label its checkout carried. Revenue is attributed to that label; the dashboard does not provide an individual visitor’s purchase history.

## Compare traffic and revenue

Use **Revenue** above the overview chart to focus on revenue over time. The **Sources** card helps you compare traffic and revenue side by side. **Revenue per visitor** is an aggregate average for the selected range, not the amount spent by each visitor.

A high-traffic source is not necessarily the largest revenue source. Look at both revenue and purchase count before drawing a conclusion from one unusually large purchase.

## Understand gaps

**Unknown** means Jelto could not tell which channel a payment came from: its checkout carried no channel, or its website visit could not be found. **(not set)** means the visit was found and had no such campaign tag.

A dash can mean that no matching revenue rows exist for a source. Missing attribution is not proof that the traffic produced no value. If revenue appears under Direct unexpectedly, see [why revenue shows Direct](../troubleshooting/all-revenue-shows-direct.md).

Past totals can change. A slow payment is added to the day it was made once it succeeds, a refund is subtracted on its refund date, and a refund that later fails is added back.

Renewal preferences can affect the displayed totals. Revenue is shown in the currency each payment arrived in; when a range spans currencies, Jelto shows one total per currency instead of converting them.

Need to connect payments? Start with the [Stripe](../payments/stripe.md), [Lemon Squeezy](../payments/lemon-squeezy.md), or [Polar](../payments/polar.md) setup guide.
