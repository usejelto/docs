---
title: "Verify website tracking"
group: start
slug: start/verify
summary: "Open your published site and confirm that Jelto receives the visit."
---

# Verify website tracking

Check with a real visit to the published site. A script that loads is not proof that Jelto received the visit.

## Check your installation

1. Publish the script. In Jelto, stay on **Install Jelto** or open **Settings → Installation**.
2. If your product has several addresses, select the right one under **Website to check**. A visit to `www.example.com` does not verify a different hostname.
3. Choose **Open website** and view a page in a normal browser tab. If your site asks for analytics consent, make that choice first.
4. Return to Jelto. The page updates by itself; choose **Check traffic** to check right away.

**Addresses and check times** shows each address and when it was last checked.

## What success means

Jelto says your address is connected and shows **Last received** with a time. This confirms collection for the page you opened.

Open a second page through your site's normal navigation and confirm that it appears in the dashboard's **Pages** card. Choose a date range that includes today and remove filters while checking.

## Still waiting for traffic

Start with **Still waiting?** below the check. Then go through this list:

- **Is the script live?** Look for your product ID (`prd_8f3kq2m9x1`) and the script URL in the live site's HTML.
- **Is the address right?** Use the hostname shown in the address bar; redirects may change it. A new website allows both `example.com` and `www.example.com`, but another subdomain, such as `blog.example.com`, needs its own entry. In setup, choose **Add hostname**; your other addresses stay.
- **Do visits come from another address?** Jelto then says that visits are arriving from a hostname you have not allowed. Choose **Open Allowed hostnames** and add it if it belongs to this website.
- **Is the request blocked?** Try a browser without an ad blocker, and check your [content security policy](../web/configuration.md#endpoints-and-content-security-policy). [No data arriving](../troubleshooting/no-data.md#website-checklist) shows how to check both in your browser's DevTools.
- **Is collection paused?** Choose **Resume in Traffic & usage**. No visits are counted until you resume.
- **Are you testing locally?** Localhost, `file:` pages, automation and `?jelto_ignore=1` are excluded by default. Use the explicit [local testing option](../web/configuration.md#local-testing) for localhost; automated visits are not a substitute for this check.

See [No data arriving](../troubleshooting/no-data.md) for a focused checklist.
