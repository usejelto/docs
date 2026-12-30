---
title: "Install website tracking"
group: start
slug: start/website
summary: "Give your coding agent one prompt, or paste one script, then publish your site."
---

# Install website tracking

One script on your site counts pageviews, visits and supported automatic interactions. You need permission to edit and publish the website.

New to Jelto? [Add your website](quickstart.md) first. Setup then opens **Install Jelto**. For an existing product, open **Settings → Installation**; it has the same two options.

## Install the script

### Use an AI agent

Choose this if your website's code is in a project that a coding agent can open.

1. On the **Use an AI agent** tab, choose **Copy prompt**.
2. Paste it into Claude Code, Codex, Cursor or another agent with your website's code open.
3. Review the changes and publish your site as usual.

The prompt is in English. It includes your public product ID (`prd_8f3kq2m9x1`), your saved tracking preferences, the complete script and a checklist for your framework. The agent detects the framework; choose one under **Framework** if you prefer. **View prompt** shows the full text, so you can read it or copy it by hand.

If you change a tracking preference later, copy the prompt again. A copied prompt or a passing build does not confirm that Jelto receives traffic. [Check the first visit](#check-the-first-visit).

### Add it yourself

Choose this for WordPress, Shopify, another site builder, or when you want to paste the code yourself.

1. On the **Add it yourself** tab, choose what your website is built with: **HTML or other**, **Next.js**, **React / Vite**, **SvelteKit**, **WordPress** or **Shopify**.
2. Choose **Copy code**.
3. Paste it into the shared `<head>` of your site, or into your site builder's custom code setting. **Step-by-step guide** opens the exact steps; see also the [platform guides](../README.md#install).
4. Save and publish the website. A change in an editor preview is not necessarily live.

This is Jelto's standard cookieless script. Replace `YOUR_PRODUCT_ID` with your product ID. If the code you copied uses a custom tracking domain, cookie mode or other options, keep those values.

```html
<script defer
  data-product="YOUR_PRODUCT_ID"
  data-endpoint="https://app.jelto.io/v1/e"
  src="https://app.jelto.io/jelto.js"></script>
```

The product ID is public. A secret API key (`jk_…`) never belongs in this tag. Keep `data-endpoint` when your copied code includes it, especially with a custom tracking domain. Add the script once per HTML document; Jelto follows supported page changes in single-page apps itself.

## Check the first visit

Below the code, Jelto shows **Waiting for the first visit** to your address.

1. Open your published website in a normal browser tab. **Open website** takes you there.
2. Return to Jelto. The page updates by itself; **Check traffic** checks right away.
3. When it says your address is connected, choose **Open dashboard** or **See next steps**.

You can continue before the first visit. The website counts as connected only after Jelto receives a pageview.

If nothing arrives, open **Still waiting?** for the usual reasons. If visits come from an address you have not allowed, Jelto says so and shows **Open Allowed hostnames**, where you can add it. See [Verify website tracking](verify.md) for the full check.

## Options

Under the check, **Options** shows your current choices in one line. Change them only if you need to:

- **Use cookie mode** recognizes returning browsers. Copy the code or prompt again after turning it on, and read [Cookies and domains](../analytics/cookies-and-domains.md) first.
- **I also have an app** adds app setup to your next steps. This choice is remembered in your browser. A product with a registered app includes it automatically.
- **I already have users or payments** shows what to do before the first data arrives. Your team sees this answer too. It does not classify app installs or change collection.
- **More tracking preferences** opens **Settings → Installation**.

### Moving from another analytics tool

Review [Plausible migration](../imports/plausible.md) before your first production visit: Jelto imports only days before its first visit, and a test visit counts as one. Match the reporting timezone of the source first, and use a separate Jelto product for development tests. Keep your previous analytics running until Jelto covers all your production pages and hostnames.

## Next steps

After installation, **Next steps** lists what else Jelto can do. Everything is optional, and you can start in any order, even before the first visit. Finished steps show **Done**. You can find all of them in **Settings** later.

### Connect your app

This step appears when you chose **Website and app** or turned on **I also have an app**. See [Connect a desktop app](apps.md).

### Track a goal

Count a signup, a download or anything else that matters.

1. Choose **Track a goal** and enter an **Event name**, such as `signup`.
2. Choose **Where the action happens**, then **Copy goal code**.
   - **Website JavaScript**: run the code after the action succeeds.
   - **Website HTML attribute (no code)**: add the attribute to the link or button, such as `<a href="/signup" data-jelto-event="signup">Sign up</a>`. It counts clicks. A form also needs the [goals helper](../goals/forms-and-visibility.md).
3. Publish your site, do the action once, then choose **Check goal**.

The check confirms that Jelto has received the event from your website. See its count in the dashboard's **Goals** card, with today in the date range and no filters. Copied code alone does not verify a goal. Read [Create a goal](../goals/create-goal.md) for details.

### Connect revenue

Choose Stripe, Lemon Squeezy or Polar and follow its guide to create a key. Check the account and its products before you connect, then use **Set up checkout** to link payments to traffic. Payment history and checkout attribution are verified separately.

For Paddle or another provider, choose **Other / Payments API** and send payments from your server. You can also do this later in **Settings → Revenue**. See [Connect revenue](../payments/connect.md).

### Ask an AI assistant

Connect Claude, ChatGPT, Cursor or another assistant and ask about your numbers. See [MCP setup](../mcp/setup.md).

## Common problems

- **Only the homepage appears:** move the script to the shared layout.
- **Nothing arrives:** check the address, your [content security policy](../web/configuration.md#endpoints-and-content-security-policy), blocker extensions and the [missing-data guide](../troubleshooting/no-data.md).
- **Counts look doubled:** check for [duplicate installations](../troubleshooting/duplicate-pageviews.md).

For optional behavior, use [Script configuration](../web/configuration.md).
