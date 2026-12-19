const sources = import.meta.glob<string>("../components/**/*.tsx", {
  query: "?raw", import: "default",
});

export function getSource(path: string) {
  return sources["../" + path]();
}
