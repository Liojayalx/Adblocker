const RULESET = "ads";
const ALLOW_BASE = 1000;

async function applyEnabled(enabled) {
  await chrome.declarativeNetRequest.updateEnabledRulesets(
    enabled ? { enableRulesetIds: [RULESET] } : { disableRulesetIds: [RULESET] }
  );
}

// Per-site allowlist implemented as dynamic "allowAllRequests" rules.
async function syncAllowlist(list) {
  const old = await chrome.declarativeNetRequest.getDynamicRules();
  const addRules = list.map((d, i) => ({
    id: ALLOW_BASE + i,
    priority: 100,
    action: { type: "allowAllRequests" },
    condition: { requestDomains: [d], resourceTypes: ["main_frame", "sub_frame"] }
  }));
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: old.map((r) => r.id),
    addRules
  });
}

chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) applyEnabled(changes.enabled.newValue !== false);
  if (changes.allowlist) syncAllowlist(changes.allowlist.newValue || []);
});

chrome.runtime.onInstalled.addListener(async () => {
  const { enabled = true, allowlist = [] } = await chrome.storage.local.get(["enabled", "allowlist"]);
  await applyEnabled(enabled);
  await syncAllowlist(allowlist);
});

// Badge shows number of blocked requests on the active tab.
chrome.declarativeNetRequest.setExtensionActionOptions({ displayActionCountAsBadgeText: true });
