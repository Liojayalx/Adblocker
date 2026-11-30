const $ = (id) => document.getElementById(id);
let host = "";

async function render() {
  const { enabled = true, allowlist = [] } = await chrome.storage.local.get(["enabled", "allowlist"]);
  $("enabled").checked = enabled;
  $("host").textContent = host;
  $("site").disabled = !host;
  $("site").textContent = allowlist.includes(host) ? "Block ads on this site again" : "Allow ads on this site";
}

$("enabled").addEventListener("change", (e) => chrome.storage.local.set({ enabled: e.target.checked }));

$("site").addEventListener("click", async () => {
  const { allowlist = [] } = await chrome.storage.local.get("allowlist");
  const next = allowlist.includes(host) ? allowlist.filter((d) => d !== host) : [...allowlist, host];
  await chrome.storage.local.set({ allowlist: next });
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) chrome.tabs.reload(tab.id);
  render();
});

(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { host = new URL(tab.url).hostname; } catch { host = ""; }
  render();
})();
