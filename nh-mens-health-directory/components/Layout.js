import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="font-semibold text-lg">NH TRT Clinic Directory</Link>
          <nav className="space-x-6 text-sm">
            <Link href="/clinics">TRT Clinics</Link>
            <Link href="/peptides">Peptides</Link>
            <Link href="/how-we-rank">How We Rank</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      <footer className="border-t bg-white mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-slate-600">
          <p>Directory of physical TRT clinics in New Hampshire. Many also offer peptide therapy and ED treatment. Not medical advice. Rankings based on publicly available information.</p>
          <p className="mt-2">Disclosure: The operator of this directory also operates a TRT clinic in New Hampshire. Scoring criteria are applied consistently and published openly.</p>
        </div>
      </footer>
    </div>
  );
}