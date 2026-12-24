const sources = import.meta.glob<string>("../components/**/*.tsx", {
  query: "?raw", import: "default",
});

export function getSource(path: string) {
  return sources["../" + path]();
}

export async function getPrompt(id: string) {
  const { default: registry } = await import("../registry.json");
  return registry.find(entry => entry.id === id)?.aiPrompt ?? "";
}
