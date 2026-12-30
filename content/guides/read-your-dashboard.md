---
title: "Read your dashboard"
group: guides
slug: guides/read-your-dashboard
summary: "Choose a metric, explore its trend, and compare dates."
---

# Read your dashboard

Start with a question: is traffic growing, are more people taking action, or is revenue changing? Your dashboard brings those answers into one view.

Open a product from **Your products**, or use the product selector at the top of a dashboard. The screenshots in these guides use Jelto’s built-in sample data.

## Choose what to explore

Select a metric above the chart to show its trend. **Main metric** marks the number you chose to highlight; [choose another one](../analytics/kpi.md) in Settings. The selected dates and filters apply to the report below.

[![Web Journal dashboard with Visitors highlighted and an arrow from Select a metric pointing to the selected metric tile.](../images/01-dashboard-overview.png)](../images/01-dashboard-overview.png)

*Select a metric to show its trend over the chosen dates. Select the image to view it at full size.*

The cards you see depend on whether the product has website activity, app activity, or both. Website visitors and app installs describe different populations.

## Choose dates and compare

1. Open the date button beside the previous-period arrow. Choose a preset, or **Custom** for specific dates.
2. Use **Compare** in the same menu to choose **Previous period** or **Same period last year**. Choose **None** to remove the comparison.

[![Open date range menu with badge 1 pointing to date presets and badge 2 pointing to the Compare selector.](../images/02-date-comparison.png)](../images/02-date-comparison.png)

*Choose a date range, then use Compare to add a comparison period. Select the image to view it at full size.*

With a comparison, the line under each number shows the earlier value, such as **from 275**. Point to it for the exact change. Tables add a **Change** column. Jelto leaves the change out when either period has fewer than 10 visits, installs or payments, because one more or less would swing it. It also leaves the change out when the earlier period began before Jelto measured the product in full, or when visitors were counted differently in the two periods, for example with cookies in only one of them.

Presets such as **Today** and **7 d** use the product's timezone, not your browser's.

Use the arrows beside the date button to move between adjacent periods. The date printed above the chart tells you which period you are reading.

## Read a point on the chart

Select a chart point to pin its values. Press **Escape** to dismiss the pinned details. **Activity** opens alternative views of aggregate website activity; **Trend** returns to the chart.

A dash is not automatically zero. Open **Details** where available to understand missing, limited, or unavailable measurements. Visitor counts use the product’s collection mode; in the cookieless example, the same browser can count again on another day. That count starts afresh at 00:00 UTC, whatever the product's timezone.

Next: [Filter your data](filter-your-data.md) or [understand app usage](understand-app-usage.md).
