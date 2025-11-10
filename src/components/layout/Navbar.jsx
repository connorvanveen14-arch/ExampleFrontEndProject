import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white font-semibold">G</span>
          <span className="text-lg font-semibold tracking-tight">GenericCo</span>
        </a>

        <button
          className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {open ? (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          <li><a href="features" className="text-sm text-gray-700 hover:text-black">Features</a></li>
          <li><a href="pricing" className="text-sm text-gray-700 hover:text-black">Pricing</a></li>
          <li><a href="faq" className="text-sm text-gray-700 hover:text-black">FAQ</a></li>
          <li>
            <a href="contact" className="inline-flex items-center rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:opacity-90">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`md:hidden ${open ? "block" : "hidden"} border-t`}>
        <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3">
          <li><a href="features" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">Features</a></li>
          <li><a href="pricing" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">Pricing</a></li>
          <li><a href="faq" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">FAQ</a></li>
          <li><a href="contact" className="block rounded-md bg-black px-3 py-2 text-sm font-medium text-white">Contact</a></li>
        </ul>
      </div>
    </header>
  );
}
