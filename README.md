# AdBlocker for Safari (native, no JavaScript)

A Safari **Content Blocker** app extension for iOS and macOS, written in Swift.
Safari compiles `ContentBlocker/blockerList.json` into native rules, so blocking
happens inside WebKit and no scripts run on pages.

- `ContentBlocker/` – the extension: `blockerList.json` (third-party ad/tracker domains, ad path patterns, CSS element hiding) and a Swift request handler
- `App/` – SwiftUI host app that shows status and reloads the rules
- `project.yml` – XcodeGen spec

## Build (needs a Mac with Xcode 15+)
1. `brew install xcodegen && xcodegen`
2. Open `AdBlocker.xcodeproj`, set your Team and change the `com.example` bundle IDs (also update `extensionID` in `App/ContentView.swift`)
3. Run on a device/simulator, then enable it: iOS *Settings › Apps › Safari › Extensions*, macOS *Safari › Settings › Extensions*

Add rules to `blockerList.json` (Apple's [Content Blocker format](https://developer.apple.com/documentation/safariservices/creating-a-content-blocker)) and tap **Reload rules**.

## Get an IPA (iOS)
Building needs macOS, so this repo includes a GitHub Actions workflow (`.github/workflows/build-ipa.yml`)
that produces an **unsigned** `AdBlocker.ipa`. Run it from the **Actions** tab (*Build IPA* › *Run workflow*)
and download the `AdBlocker-unsigned-ipa` artifact.

An unsigned IPA won't install as-is. Sign and install it with your Apple ID using
[AltStore](https://altstore.io) or [Sideloadly](https://sideloadly.io) (free accounts expire after 7 days),
or re-sign it with a paid developer account. Then enable it under *Settings › Apps › Safari › Extensions*.

## System-wide DNS profile (all apps)
`profiles/AdBlockerDNS.mobileconfig` points iOS DNS at AdGuard DNS (DNS-over-HTTPS), blocking ad and tracker domains in every app.
Open the file on the iPhone (AirDrop/Files/Safari download) › *Settings › General › VPN & Device Management* › install,
then it appears under *Settings › General › VPN & Device Management › DNS*. Remove it there any time.
Limit: ads served from the app's own content hosts (e.g. TikTok in-feed video ads) can't be separated by DNS.
