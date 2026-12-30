---
title: "Connect a desktop app"
group: start
slug: start/apps
summary: "Choose your framework, add the SDK with one prompt or by hand, and check the first app activity."
---

# Connect a desktop app

An app SDK reports installs, active installs, versions and your own events. A website script does not measure a desktop app.

Already have users? Read [Add Jelto to an app with existing users](existing-app.md) before you release.

## Connect the app

**Where to start**

- **App only:** after you choose **Add app** on the first screen, setup opens **Connect your app**.
- **Website and app:** choose **Connect your app** under **Next steps**. It is there when you chose **Website and app** or turned on **I also have an app**.
- **Existing product:** open **Settings → Installation → Apps** and choose **Add app**.

**Add the app**

1. Choose the **Framework / SDK** your app is built with: Swift, Electron, Tauri or .NET.
2. Under **Operating systems**, select every system you release. Swift apps run on macOS. Each system is listed as its own app, identified by its platform (`macos`, `windows`, `linux`), and all use the same SDK setup.
3. Choose **Get setup code** or **Add app**, whichever the form shows.

Set a custom **App identifier** only for a second app on the same operating system, and pass it when you start the SDK. The first app has it under **Name and identifier**.

**Add the SDK**

Setup shows the code right away. In Settings, choose **Set up SDK** beside the app. Then [use an AI agent](#set-up-with-ai) or choose **Add it yourself** and follow the guide for [Swift](../sdk/swift.md), [Electron Forge](../sdk/electron-forge.md), [Electron Vite](../sdk/electron-vite.md), [Tauri](../sdk/tauri.md) or [.NET](../sdk/dotnet.md).

- Start the SDK once, when your app decides that analytics is allowed.
- Pass `installOrigin`: `new` for an app that had no users before Jelto. Otherwise work out `new`, `existing` or `unknown` from each installation's saved state, as described in [Add Jelto to an app with existing users](existing-app.md#classify-the-installation-when-you-initialize).
- The example you copy from Jelto sends `unknown`, which is safe. Replace it before you release: the first value sent is final, and Retention, Onboarding and license conversion leave `unknown` installs out.
- Keep secret API keys (`jk_…`) out of desktop binaries.

## Set up with AI

1. On the **Use an AI agent** tab, check the **SDK**, then choose **Copy prompt**.
2. Paste it into Claude Code, Codex, Cursor or another agent with your app's code open.
3. Review the changes, then build and open your packaged app.

The prompt is in English. It includes your public product ID (`prd_8f3kq2m9x1`), the app identifier, the tracking endpoint, a start-up example and the SDK guides. It asks the agent to respect your analytics choice, start the SDK once in the right place, run your builds and explain how to verify app activity. It contains no secret API key. **View prompt** shows the full text.

The prompt names the published package for your SDK: the Jelto Swift package from GitHub, `@jelto/electron` on npm, `@jelto/tauri` on npm with `tauri-plugin-jelto` on crates.io, or `Jelto` on NuGet. The agent installs the current release with your project's package manager. It should report any installation error and the checks it could not run.

A copied prompt or a passing build does not verify app activity.

## Verify app activity

1. Open your packaged app with analytics allowed, and keep it open for a few seconds.
2. In Jelto, choose **Check app activity**. You find it in setup and in **Settings → Installation → Apps**.
3. Look at that app's state. **Receiving activity** means it works.

| State | Meaning |
| --- | --- |
| **Receiving activity** | Jelto recently received this app's daily check-in. **Last received** shows the time and version. |
| **Connected** | The SDK worked before, but there is no recent activity. |
| **No activity yet** | Jelto holds no check-in from this app. This does not prove that it never reported. |
| **Status unknown** | The check could not run. Try again. |

Each app is checked on its own: activity from macOS does not verify Windows. The SDK sends its first batch about 2 seconds after it starts, and later events about 5 seconds after they are tracked. Offline sends retry with backoff. Jelto stores events within about a second. Do not reset an install ID again and again to test counts.

Each app also shows which install answers, licenses and published version Jelto has received. If you see `unknown` installs, check how your app answers `installOrigin`. If a paid license is missing, either no paid customer has reported yet or your license value needs a correction; check the saved license before you change it. These checks never rebuild earlier history.

Version adoption needs known app versions, and retention needs time and enough installs. Read [Understand app usage](../guides/understand-app-usage.md) before interpreting an empty metric.

### Test in a separate product

Use a separate Jelto product for development tests, and put its product ID in development builds. The trial includes two products for this purpose. Before choosing Starter, delete the test product and allow at least seven days for deletion to finish, or choose Growth to keep both.

## After the app is connected

Choose **See next steps** or **Open dashboard**. Everything here is optional:

- **Track a goal:** enter an **Event name**, choose your SDK, copy the code and run it after the action succeeds. Build and open the packaged app, do the action once, then choose **Check goal**. App and website events are checked separately. You can do the same in **Settings → Installation → Apps**. Jelto discovers valid event names and property keys on first receipt; no preregistration is needed. See [Create a goal](../goals/create-goal.md).
- **Set the published version:** see who runs the latest version. See [Configure the published version](../guides/understand-app-usage.md#configure-the-published-version).
- **Licenses:** if your app has licenses, open **Licenses, versions and when reports fill in** for an example.
- **Ask an AI assistant:** ask about installs and versions. See [MCP setup](../mcp/setup.md).

## Website and app together

You can compare website visits, download clicks and app installs in one product. A download-to-install ratio does not identify which visitor installed your app. See [distribution channels](../distribution/homebrew.md) for what each delivery method can report.
