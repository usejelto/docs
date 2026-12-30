---
title: "MCP setup"
group: mcp
slug: mcp/setup
summary: "Connect Claude, Claude Code, ChatGPT, Codex, Cursor, VS Code or another assistant."
---

# MCP setup

Connect your assistant once, then ask it about your numbers.

## Start in Jelto

1. Open your product's **Settings → AI assistants**.
2. Under **Connect your assistant**, choose **Claude**, **Claude Code**, **ChatGPT**, **Codex**, **Cursor**, **VS Code** or **Other**.
3. Follow the steps. Your browser opens so you can sign in to Jelto and choose the products to share.

The same steps are in **Account settings → API / MCP** and below. You need a Jelto account with access to a product. If you use the assistant at work, your organization's settings must allow custom MCP connections.

The MCP server URL is `https://app.jelto.io/api/mcp`. There is nothing to install.

## Connect your client

Choose your assistant, then [review the Jelto consent page](#approve-the-connection). Assistants change their menus from time to time; their own guides are linked below.

### Claude web and desktop

1. In Jelto, choose **Copy URL**, then **Open Claude connectors**.
2. In Claude, choose **Add**, then **Add custom connector**, and paste the URL. Name it Jelto.
3. Choose **OAuth** as the sign-in method and connect. Then sign in to Jelto and choose the products to share.

Turn the connector on in the conversation where you want to use it. On a Team or Enterprise plan, an organization owner adds it first; each person then connects with their own Jelto account. See [Claude's custom connector instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

### Claude Code

Run this in your project folder:

```sh
claude mcp add --transport http jelto https://app.jelto.io/api/mcp
```

Open Claude Code, enter `/mcp`, select `jelto` and sign in. Then choose the products to share. The connection applies to your current project. See [Claude Code's MCP documentation](https://code.claude.com/docs/en/mcp) for other scopes.

### ChatGPT

Jelto works in the ChatGPT desktop app, and on chatgpt.com with a Business, Enterprise or Edu plan. The mobile app can't connect.

**Desktop app**

1. In the ChatGPT desktop app, open **Settings**, then **MCP servers**, and choose **Add server**.
2. Name it Jelto, choose **Streamable HTTP** and paste the MCP server URL.
3. Save and choose **Restart**. Then choose **Authenticate**, sign in to Jelto and choose the products to share.

Codex uses this connection too. See the [OpenAI MCP documentation](https://learn.chatgpt.com/docs/extend/mcp).

**chatgpt.com**

1. In Jelto, choose **Open ChatGPT plugins**. In Plugins, select the plus button, then **Add custom MCP server**.
2. Name it Jelto and paste the MCP server URL as the server URL.
3. Choose **OAuth**, accept the risk warning, then choose **Create as a plugin**.
4. Install the plugin, sign in to Jelto and choose the products to share.

A workspace admin may have to add it for you. On another plan, use the desktop app. See [OpenAI's plan requirements](https://help.openai.com/en/articles/12584461) and its [custom MCP server guide](https://developers.openai.com/api/docs/guides/custom-mcp-server).

### Codex

Run these in your terminal:

```sh
codex mcp add jelto --url https://app.jelto.io/api/mcp
codex mcp login jelto
```

Your browser opens. Sign in to Jelto and choose the products to share. `codex mcp list` shows the configuration, and `/mcp` in a Codex conversation shows active servers. The ChatGPT desktop app uses this connection too. See the [OpenAI MCP documentation](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) for more options.

### Cursor

In Jelto, choose **Add to Cursor**. Confirm in the editor, then sign in to Jelto and choose the products to share. Cursor is now Grok Build; these steps work for both.

If the button does nothing, open **Button did nothing? Add it by hand** and add this to `~/.cursor/mcp.json`, or to `.cursor/mcp.json` in one project. Keep any other servers already in the file.

```json
{
  "mcpServers": {
    "jelto": {
      "url": "https://app.jelto.io/api/mcp"
    }
  }
}
```

See [Cursor's MCP documentation](https://cursor.com/docs/mcp) for file locations and sign-in.

### VS Code with Copilot

In Jelto, choose **Add to VS Code**, then **Install in VS Code**. Sign in to Jelto and choose the products to share.

To add it by hand, run **MCP: Add Server** from the Command Palette, choose **HTTP**, paste the MCP server URL and name it `jelto`. Or merge this entry into your project's `.vscode/mcp.json`:

```json
{
  "servers": {
    "jelto": {
      "type": "http",
      "url": "https://app.jelto.io/api/mcp"
    }
  }
}
```

Enable Jelto's tools for your chat. **MCP: Open User Configuration** opens a personal configuration shared across workspaces. See [VS Code's MCP setup guide](https://code.visualstudio.com/docs/agent-customization/mcp-servers).

### Another MCP client

Add a remote MCP server with the MCP server URL. Name it Jelto and choose **Streamable HTTP** if it asks for a transport. If it asks how to sign in, choose **OAuth**. Then choose the products to share. A browser visit to `/api/mcp` is not a connection test: use the client's MCP connection flow.

If you are writing a client, the [OAuth reference](oauth.md) covers discovery, registration, callback validation and token refresh. A client that cannot complete this flow may support the token setup below.

## Approve the connection

1. Sign in to Jelto in the browser opened by your assistant. Review any current agreements if prompted.
2. On **Connect to Jelto**, check the signed-in email and the requesting app's identity. The app's displayed name is supplied by its developer and is not verified by Jelto.
3. Select the products to share. None are selected automatically, and future products are excluded.
4. Review **Permissions**. The read permissions your assistant asked for are selected; clear the ones you do not want to give. **View products** and **Read analytics** are enough for reports. Team information and changes are never selected for you, and permissions your assistant has not requested do not appear.
5. Choose **Allow access**, return to your assistant and run the verification prompt below.

Choose **Deny** to stop. A consent request expires after ten minutes and must be completed in the browser that started it. Start a new connection attempt if it expires.

## Use a token instead of OAuth

Use a token for scripts, or when your assistant asks for a token instead of opening the browser. An account token (`jt_…`) can cover selected products and the additional account operations listed in the [access comparison](introduction.md#choose-the-access-you-need).

1. In **Account settings → API / MCP**, choose **Create token**.
2. Enter a **Token name**, such as `Cursor reporting`, and select products. Leave **All products** off unless the workflow needs future products or product creation.
3. Keep **View products** and **Read analytics** for reporting, adding only the permissions the workflow needs.
4. Choose **Create token**, copy the `jt_` value into your client's credential store, and choose **I’ve saved it**. The full value is shown once.

For a single product, you can instead create a `jk_` key in **Settings → Developer**. See [API keys](../manage/api-keys.md) for its analytics and funnel scopes. Product IDs (`prd_…`) and payment-provider secrets are not MCP credentials.

Use the token as an `Authorization: Bearer` header. Keep it out of source control and chat messages. If you use an environment variable, make sure it is available to the process running your client; a desktop app may not inherit variables from your terminal.

For Codex, set `JELTO_TOKEN` privately, then add a token connection with:

```sh
codex mcp add jelto-token --url https://app.jelto.io/api/mcp --bearer-token-env-var JELTO_TOKEN
```

This uses a separate name so it does not overwrite an existing OAuth entry. Enable only the connection you intend to use. Codex also supports the `bearer_token_env_var` configuration field, as described in the [OpenAI MCP reference](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).

For Cursor, add `headers` to the server entry:

```json
{
  "mcpServers": {
    "jelto": {
      "url": "https://app.jelto.io/api/mcp",
      "headers": {
        "Authorization": "Bearer ${env:JELTO_TOKEN}"
      }
    }
  }
}
```

`${env:JELTO_TOKEN}` is [Cursor's environment-variable syntax](https://cursor.com/docs/mcp#config-interpolation). Other clients may use a different syntax or a dedicated credential field. Do not paste this configuration into an unrelated client without adapting it.

## Verify access

Copy the first question from **Ask your first question** in Jelto, or ask your assistant:

```text
Use jelto_products_list to show my available product names, IDs and timezones. Ask me to choose a product, then use jelto_analytics_catalog to show its available metrics. Do not make any changes.
```

A working connection returns the products allowed by your grant and the selected product's metric catalog. A tool appearing in the client does not guarantee permission to call it. Check the returned result, then try a [usage example](usage-examples.md).

If products are missing or a call fails, follow [connection troubleshooting](best-practices-and-troubleshooting.md#connection-and-access-problems).

## Change or remove access

In **Account settings → API / MCP**, review **Connected apps** and **Account tokens**, including the products, permissions and last-used time.

- For OAuth, reconnect to approve different products or permissions. Connections require fresh consent after 90 days. Revoke the old connection if you no longer need it.
- For an account token, **Edit permissions** changes its access. **Replace token** immediately disables the old value and issues a new one; update the client before using it again. Account tokens have no automatic expiry.
- **Revoke access** disables the selected connection or token. Changing a token's permissions, replacing it or revoking it also disables credentials delegated from it.

Revoking access prevents new calls. A request already running may finish, and revocation cannot remove data the client has already received.

## Let a coding agent do the setup

**Settings → AI assistants** also has prompts that you paste into Claude Code, Codex or Cursor with your project open. They work without an MCP connection.

- **Install website tracking** adds the script with your saved settings. See [Install website tracking](../start/website.md#use-an-ai-agent).
- **Add the app SDK** prepares the prompt for your app and its framework. See [Connect a desktop app](../start/apps.md#set-up-with-ai).
- **Add a goal** asks which action matters, then tracks it. See [Create a goal](../goals/create-goal.md).

Review the changes before you publish.
