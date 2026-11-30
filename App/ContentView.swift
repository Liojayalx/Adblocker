import SwiftUI
import SafariServices

struct ContentView: View {
    // Must match PRODUCT_BUNDLE_IDENTIFIER of the ContentBlocker target in project.yml.
    static let extensionID = "com.example.AdBlocker.ContentBlocker"

    @State private var status = "Checking…"
    @State private var enabled = false

    var body: some View {
        VStack(spacing: 20) {
            Image(systemName: enabled ? "checkmark.shield.fill" : "shield.slash")
                .font(.system(size: 64))
                .foregroundStyle(enabled ? .green : .secondary)
            Text("AdBlocker").font(.largeTitle.bold())
            Text(status).foregroundStyle(.secondary)
            if !enabled {
                Text("iOS: Settings › Apps › Safari › Extensions › AdBlocker\nmacOS: Safari › Settings › Extensions")
                    .font(.footnote).multilineTextAlignment(.center)
            }
            Button("Reload rules") { reload() }.buttonStyle(.borderedProminent)
        }
        .padding()
        .onAppear(perform: refresh)
    }

    private func refresh() {
        SFContentBlockerManager.getStateOfContentBlocker(withIdentifier: Self.extensionID) { state, error in
            DispatchQueue.main.async {
                if let error { status = error.localizedDescription; enabled = false }
                else { enabled = state?.isEnabled ?? false; status = enabled ? "Blocking ads in Safari" : "Not enabled yet" }
            }
        }
    }

    private func reload() {
        SFContentBlockerManager.reloadContentBlocker(withIdentifier: Self.extensionID) { _ in refresh() }
    }
}
