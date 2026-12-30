---
title: "Manage collection and data"
group: manage
slug: manage/privacy-and-data
summary: "Review collection choices, export data and understand deletion controls."
---

# Manage collection and data

Use product settings to control what your site collects and how its data is managed. Keep collection preferences, report filters and deletion as separate decisions.

## Review collection

Check **Settings → Traffic & usage** for website pause and traffic exclusions. Check **Settings → Installation** for the script and its **Tracking preferences**. [Cookies and domains](../analytics/cookies-and-domains.md) explains their reporting effects.

Avoid names, emails, IP addresses and personal identifiers in URLs, event names and custom properties. Use aggregate labels such as a plan or feature name. Do not introduce a shared website/app identity. The optional checkout helper can retain the existing pageview UUID in product-scoped tab storage for 30 minutes and forward it to the payment provider to measure website conversions and funnels. It does not create a new visitor cookie; `data-payment-memory="off"` disables that checkout storage.

## Export and import

As an Owner, open **Settings → Privacy & data** and go to **Export data**. Choose a **Table** and dates, then **Download CSV**. **Export one install only** narrows the file to one app install. Keep exported files private. [Plausible imports](../imports/plausible.md) appear under **Import history** and can be managed separately from native collection.

Choose **Create verified export** for a completed CSV with a row count, byte count and
SHA-256 checksum. When it is ready, **Download verified export** uses your current Owner
session. Stored files expire **seven days after the job is created**; polling or
downloading does not restart that clock. Existing jobs use their original creation
time, so older files may already be expired when this policy is introduced.

Expired links stop working immediately. Scheduled maintenance removes the stored
file and record, retrying failures. Create a new export if you need another copy.
Keep any downloaded files private and manage their retention on your own devices;
Jelto cannot delete copies you have already downloaded or shared.

## Delete data

Read each confirmation before you proceed: it says what will be removed and whether you can undo it.

- **One app install:** open **Erase one install** in **Settings → Privacy & data**, enter its `install_id` and choose **Erase install**. This cannot be undone.
- **Imported history:** choose **Remove imported history** under **Import history**. Data that Jelto collected is kept.
- **Server crawler requests:** choose **Delete server crawler data** in **Settings → Traffic & usage → Server crawlers**.
- **The whole product:** as an Owner, open **Settings → Privacy & data → Delete product**, type the product's name and choose **Delete product**. Collection stops right away, and all data is erased 7 days later. Choose **Undo deletion** on the same page before erasing starts.
- **Your account and all its products:** cancel any active subscription first. Then open **Account settings → Delete account**, type your email and choose **Delete account**. Collection stops right away, and everything is erased 7 days later. Until then, sign in and choose **Undo account deletion** on the same page.

During those 7 days, connected payment providers, Search Console and GitHub keep syncing, so undoing a deletion leaves no gap in that data. Disconnect a service first if you want it to stop now.

Erasing one installation also revokes and removes its installation-specific exports
and all product-wide exports, including jobs already in progress. Other installations’
specific exports remain available until their own expiry. You can produce fresh
exports from remaining data once erasure completes; requests during an open erasure
must be retried later. File-removal failures keep the erasure open for retry.

Product/account deletion removes all their stored exports after the cancellation
window. Cancelling the scheduled deletion before it starts preserves unexpired
exports. Restarting Jelto or cancelling a subscription does not extend file retention.

App-data requests can use the install ID available from the relevant SDK. It identifies that app installation, not a website visitor. An SDK's local `disable` or `reset` call is not a substitute for a server-side historical data request.

Retention follows the account's plan and lifecycle. Required financial usage records may remain after analytics deletion. See [account usage](usage.md) and contact the Jelto team when the available controls do not cover the requested scope.
