import Link from 'next/link';

const links = [
  { href: '/', label: 'Αρχική' },
  { href: '/category/proorismoi', label: 'Προορισμοί' },
  { href: '/category/geyseis-topikes-spesialite', label: 'Γεύσεις' },
  { href: '/category/pota', label: 'Ποτά' },
  { href: '/admin', label: 'Admin' }
];

export function Header() {
  return (
    <header className="border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-semibold tracking-[0.25em] text-ink uppercase">
          Willkommen
        </Link>
        <nav className="hidden gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.18em] text-ink/80 transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
