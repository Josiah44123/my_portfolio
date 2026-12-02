export function Footer() {
  return (
    <footer className="px-4 pb-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border pt-6 label">
        <p>© {new Date().getFullYear()} Josiah Lamuel Rosell</p>
        <p className="normal-case tracking-normal">Built with ❤️ from ya boi ^-^</p>
        <a href="#home" className="transition-colors hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
