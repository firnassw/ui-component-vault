import { lazy, type ComponentType } from "react";

const modules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>("../components/**/*.tsx");

/** Every component by its registry path. The file downloads the first time it renders. */
export const previews = Object.fromEntries(
  Object.entries(modules).map(([file, load]) => [file.slice("../".length), lazy(load)]),
);
