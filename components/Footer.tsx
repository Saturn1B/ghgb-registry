export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800 py-8 text-sm text-zinc-400">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          GHGB Registry prototype created by{" "}
          <strong className="text-emerald-300">Phobos Random</strong>.
        </p>

        <p>
          Problem, correction, or card issue? Contact{" "}
          <a
            href="mailto:TON_EMAIL_ICI"
            className="font-bold text-emerald-300 hover:text-emerald-200"
          >
            julienmachado230@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}