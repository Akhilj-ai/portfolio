import Link from "next/link";

export const metadata = {
  title: "Artwork Provenance — Akhil Dondapati",
};

export default function ArtworkProvenancePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] px-6 py-24 text-[var(--text-primary)] sm:px-10">
      <article className="mx-auto max-w-3xl space-y-12">
        <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-leaf)] hover:text-[var(--accent-sky)]">
          ← Return to the portfolio
        </Link>
        <header className="space-y-4 border-b border-[var(--border-editorial)] pb-8">
          <p className="editorial-number">ARTWORK PROVENANCE</p>
          <h1 className="font-editorial text-4xl sm:text-6xl">Marvel assets and publication note</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            The hero poster is an AI-assisted composite; Miss Minutes combines a user-supplied reference face with custom vector limbs. Background images and the closing illustration were supplied by Akhil. Marvel assets and their sources are identified below.
          </p>
        </header>
        <section className="space-y-4">
          <p className="editorial-number">LOKI SEASON 2 ARTWORK</p>
          <h2 className="font-editorial text-2xl">Official Disney press key art</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            The poster composition originates from the <a className="text-[var(--accent-leaf)] underline" href="https://press.disneyplus.com/media-kits/loki" target="_blank" rel="noreferrer">Disney+ Press Loki media kit</a> and was edited with Akhil&apos;s supplied portrait. It remains Marvel Studios / Disney copyrighted material; this repository records source provenance, not a broad reuse license.
          </p>
        </section>
        <section className="space-y-4">
          <p className="editorial-number">SUPPLIED ARTWORK & MISS MINUTES</p>
          <h2 className="font-editorial text-2xl">Backgrounds, closing illustration and character</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">The background images, closing Loki illustration, and Miss Minutes reference were supplied by Akhil; their original sources and reuse rights have not been independently verified. The Miss Minutes poses use custom vector limbs around the supplied clock face.</p>
        </section>
        <section className="space-y-4">
          <p className="editorial-number">AVENGERS INITIAL</p>
          <h2 className="font-editorial text-2xl">Original 2012 Avengers “A” vector</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            The unmodified vector comes from <a className="text-[var(--accent-leaf)] underline" href="https://commons.wikimedia.org/wiki/File:Symbol_from_Marvel%27s_The_Avengers_logo.svg" target="_blank" rel="noreferrer">Wikimedia Commons</a>, where it is identified as the 2012 Avengers logo symbol and notes potential trademark restrictions. It is used only as the first visual “A” in “AKHIL DONDAPATI.”
          </p>
        </section>
        <aside className="border border-[var(--border-editorial)] bg-[var(--bg-surface)] p-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          Obtain written Marvel/Disney permission or a suitable license before publicly publishing this portfolio with these assets. Replace them with properly licensed alternatives if approval is not granted.
        </aside>
      </article>
    </main>
  );
}
