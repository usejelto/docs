---
title: "Jelto MCP"
group: mcp
slug: mcp/introduction
summary: "Explore your analytics and manage products from an AI assistant."
---

# Jelto MCP

Ask Claude, ChatGPT, Codex, Cursor or VS Code about your numbers. Your assistant can also look into setup problems and make product changes you approve.

## Connect in a minute

1. Open your product's **Settings → AI assistants**.
2. Under **Connect your assistant**, choose yours and follow the short steps.
3. Sign in to Jelto in the browser and choose the products to share.

Then copy a question from **Ask your first question** and paste it into your assistant. [MCP setup](setup.md) has the same steps for every assistant.

## How it works

MCP, the Model Context Protocol, lets an assistant call Jelto tools and use their results in your conversation. Jelto provides a remote MCP server at `https://app.jelto.io/api/mcp`. It uses Streamable HTTP, and there is nothing to install.

## What you can do

- **Explore analytics.** Compare periods, break down traffic sources, inspect goals and funnels, and read available revenue, app, search and crawler reports.
- **Check your setup.** Inspect installation, collection health, custom tracking domains and integration status.
- **Manage product settings.** Update product details, allowed hostnames, published app versions, event definitions, preferences, traffic exclusions and crawler settings.
- **Work with your team.** As an Owner, review members and preview invitations or access changes.
- **Manage machine access.** With an account token, create products and issue or revoke narrower credentials.

The [tool reference](tools.md) covers all 44 tools and their permissions. Available data depends on the product's setup, your role and your plan, just as it does in the dashboard.

## Choose the access you need

| Connection | Product access | Use it for |
| --- | --- | --- |
| OAuth | Products you explicitly approve | Connecting an assistant through browser sign-in. Analytics, diagnostics, settings, funnels and team tools are available with the relevant permissions. |
| Account token (`jt_`) | Selected products, or **All products**, including future ones | Clients with a Bearer-token setting, selected REST operations, product creation and scoped credential management. |
| API key (`jk_…`) | One product | Basic product metadata, analytics and funnels within the key's scopes. |

Scopes describe what the connection may do. Product selection describes where it may act. Your current role still limits both. A broader token cannot make a Viewer an Owner.

## Connect with OAuth

This is the simplest way in. Add the server URL in your assistant, sign in to Jelto and review the consent page. You choose the products and permissions; future products are never included automatically. Access ends after 90 days unless you connect again. Follow [MCP setup](setup.md) for your assistant.

## Connect with a token

For scripts, and for assistants that cannot sign in through the browser. Create an account token in **Account settings → API / MCP**, or use an [API key](../manage/api-keys.md). Start with read access and store the value in the client's credential settings. See [token setup](setup.md#use-a-token-instead-of-oauth) for configuration examples.

## Try your first question

After connecting, ask:

```text
List the Jelto products I can access, including their IDs and timezones. Ask me which product to use before querying its analytics.
```

Then try a [weekly traffic summary, installation check or funnel review](usage-examples.md). The assistant can discover the metrics and dimensions before choosing a query.

## Stay in control

Read tools fetch information. Write tools return a preview until the client supplies confirmation and a retry key. Ask the assistant to show the target and proposed change before you approve it. This relies on the client's approval behavior; the confirmation field alone does not prove a human reviewed the change.

MCP has no tools for deleting a product, undoing a deletion, raw exports, billing changes, provider connections or platform administration. Delete a product, undo its deletion, export data, change billing and connect providers in the dashboard. MCP reports aggregates; it cannot reconstruct an individual journey between a website and an app.

See what is connected and revoke access in **Account settings → API / MCP**; **Manage access** on the AI assistants page opens it. Revoking stops new requests. What an assistant has already read stays with its provider. For practical guidance, continue to [best practices and troubleshooting](best-practices-and-troubleshooting.md). If you are building a client, use the [OAuth reference](oauth.md) or [account-token REST guide](../api/account-tokens.md).
