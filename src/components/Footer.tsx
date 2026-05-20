// Footer component — simple footer with copyright and GitHub link

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} PromptFixer. Built with Next.js &
          Tailwind CSS.
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-text-secondary hover:text-primary transition-colors"
        >
          View on GitHub
        </a>
      </div>
    </footer>
  );
}
