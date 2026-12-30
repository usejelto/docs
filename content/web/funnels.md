---
title: "Create a website funnel"
group: goals
slug: web/funnels
summary: "Build an ordered path of pages and goals and see where website visits drop off."
---

# Create a website funnel

A funnel measures how website visits progress through a sequence, such as opening pricing, starting checkout and reaching a success page. Start with a short journey you can verify yourself.

To measure ordered events across an app install’s lifetime, [create an app funnel](../app/funnels.md).

## Before you start

Install website tracking on the relevant hosts. [Send any custom goals](../goals/create-goal.md) used by the journey. Funnel steps use existing page paths and event names; creating a funnel does not start sending those events.

## Choose a starting point

1. Open **Settings → Events & funnels → Funnels → Add funnel**.
2. Under **Start with a template**, choose **Signup**, **Checkout**, **Download** or **Blank funnel**. If your product also has an app, keep **Website** under **Counted on**.
3. Give it a recognizable **Name**. Templates are editable starting points: replace their example paths and event names with your own.


[![Wide funnel editor with badge 1 pointing to the Signup template and badge 2 to Name, above the first Page step.](../images/17-funnel-template.png)](../images/17-funnel-template.png)

*Choose a template and name the funnel before adapting its steps to your website. This screenshot is from an earlier version; some labels differ.*

## Define each step

4. Choose **Page** or **Goal** under **Type**. Enter the **Page path**, such as `/signup`, or the exact **Event name**, such as `signup`.
5. The other fields are optional. **Step label** changes the display name. **Hostname (optional)** restricts the step to one registered host. Under **Page match**, **Equals** matches one path; **Starts with** matches a prefix, so `/docs` also matches `/docs/getting-started`.
6. Use **Add step** for additional steps. A funnel has 2–8 steps, and a product can save up to 20 funnels.

## Review and save

7. Use the reorder handle or a step's actions menu to arrange the actual journey. For keyboard use, use the available step actions.
8. Under **Funnel preview**, check the ordered labels and choose **Save**.
9. Choose **View funnel results** from the saved funnel and set the reporting dates. Read [funnel results](../guides/explore-goals-and-funnels.md) to interpret completion and drop-off.


[![Wide funnel draft with badge 5 outlining the Landing, Signup page and Signed up preview and badge 6 pointing to Save.](../images/19-funnel-preview.png)](../images/19-funnel-preview.png)

*Review the ordered labels before saving. The preview shows the definition, not measured conversions. This screenshot is from an earlier version.*

## What the results mean

Steps must occur in order within the same website visit. Extra activity between steps does not by itself complete a step. A visitor returning in a different visit is not a continuation of the original journey. Imported daily totals cannot reconstruct individual ordered visits.

Automatic goals such as `payment`, `free_trial` and `subscription_started` can be funnel steps when the [checkout helper](../payments/browser-attribution.md) links their verified provider record to an existing visit. The payment must happen after preceding steps. Unlinked completions stay in Goals and do not advance the funnel. An app install is not a browser funnel step; Jelto keeps website and app identities separate. An app event name used as a goal step is accepted by the API, but the app event never advances the website funnel; use an app funnel for an ordered app journey.

See [two complete examples](../goals/funnel-examples.md) or [troubleshooting](../troubleshooting/events-and-funnels.md).
