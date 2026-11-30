# AdBlocker for Safari (native, no JavaScript)

A Safari **Content Blocker** app extension for iOS and macOS, written in Swift.
Safari compiles `ContentBlocker/blockerList.json` into native rules, so blocking
happens inside WebKit and no scripts run on pages.

- `ContentBlocker/` – the extension: `blockerList.json` (55 third-party ad/tracker domains, ad path patterns, CSS element hiding) and a Swift request handler
- `App/` – SwiftUI host app that shows status and reloads the rules
- `project.yml` – XcodeGen spec

## Build (needs a Mac with Xcode 15+)
1. `brew install xcodegen && xcodegen`
2. Open `AdBlocker.xcodeproj`, set your Team and change the `com.example` bundle IDs (also update `extensionID` in `App/ContentView.swift`)
3. Run on a device/simulator, then enable it: iOS *Settings › Apps › Safari › Extensions*, macOS *Safari › Settings › Extensions*

Add rules to `blockerList.json` (Apple's [Content Blocker format](https://developer.apple.com/documentation/safariservices/creating-a-content-blocker)) and tap **Reload rules**.
