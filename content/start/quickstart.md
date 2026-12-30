---
title: "Create your first product"
group: start
slug: start/quickstart
summary: "Add your website or app, install Jelto, and see the first data arrive."
---

# Create your first product

A product holds the analytics of one business or application. It can contain a website, a desktop app, or both. Website visitors and app installs remain separate audiences.

You need access to the website or app you want to measure: its code, or its site-builder settings. If you don't have a Jelto account yet, [create one](https://app.jelto.io/login).

## Set up the product

Setup has three steps: **Add → Install → Next steps**.

1. **Add.** Choose **Add product** in **All products**. An account with no products starts here.
   - For a website, enter its **Website address**. Under **What are you measuring?** keep **Website**, or choose **Website and app** if you also have a macOS, Windows or Linux app. Then choose **Add website**.
   - For a desktop app without a website, choose **App only**, enter the **App name** and choose **Add app**. You can add a website later.
2. **Install.** Give the prompt to your coding agent, or add the code yourself. See [Install website tracking](website.md) or [Connect a desktop app](apps.md).
3. **Next steps.** When data arrives, choose **Open dashboard**. Goals, revenue and AI assistants are optional, in any order.

You can choose **Finish later** and return through **Finish setup** in the product list.

### Address, name and timezone

Enter a domain or paste a full address, and use the address where visitors end up. Jelto allows both `example.com` and `www.example.com` whichever one you enter. Other subdomains (such as `blog.example.com`), IP addresses and localhost get no extra address.

The website name comes from your address, and the reporting timezone from your browser. Choose **Edit** to change either one. Days start at midnight in the reporting timezone.

After setup, add other addresses that send traffic, such as `docs.example.com` or `shop.example.com`, in **Settings → Installation → Allowed hostnames**. An older website that lists only one of `example.com` and `www.example.com` needs the other one too if your site serves both. Change the name and timezone in **Settings → Overview**.

## Check the result

Follow [Verify website tracking](verify.md) or [Verify app activity](apps.md#verify-app-activity). Then [read your dashboard](../guides/read-your-dashboard.md).

Until the first pageview arrives, the website section reads **No website data yet**, with links to **Add the tracking script** and **Check Allowed hostnames**. You do not need to create another product.

## Trial and development products

The 14-day trial includes two products, which share the trial’s usage allowances. Use the second for development: name it something like “My app (development)” and put its product ID (a public value such as `prd_8f3kq2m9x1`) in development builds, so test events stay out of production reports.

Starter includes one product after the trial. Product deletion has a seven-day cancellation window, so before choosing Starter, delete the development product and allow at least seven days for deletion to finish, or choose Growth to keep both.

## Next steps

- [Create a goal](../goals/create-goal.md) for an action such as signup, then [build a funnel](../web/funnels.md) to see how visits reach it.
- [Connect revenue](../payments/connect.md) after deciding which payments belong to this product.
- [Connect an AI assistant](../mcp/setup.md) and ask it about your numbers.
- Invite collaborators through [Team](../manage/team.md).
