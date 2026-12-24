import { Component, type ReactNode } from "react";

/** Keeps one failed download, such as an old tab after a new deploy, from blanking the page. */
export default class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p role="status" className="vault-dots grid aspect-[4/3] w-full place-items-center p-6 text-center text-sm text-ink/70">
        Pratinjau gagal dimuat. Muat ulang halaman ini.
      </p>
    );
  }
}
