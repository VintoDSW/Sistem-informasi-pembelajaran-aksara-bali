import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/aksara")({
  head: () => ({
    meta: [
      { title: "Aksara Bali — Sasuluh Bali" },
      {
        name: "description",
        content:
          "Pelajari 18 aksara wianjana dan 14 aksara suara Bali beserta cara penulisan dan pelafalannya.",
      },
      { property: "og:title", content: "Aksara Bali — Sasuluh Bali" },
      {
        property: "og:description",
        content: "Katalog lengkap aksara Bali: wianjana, suara, dan angka.",
      },
    ],
  }),
  component: AksaraPage,
});

const wianjana = [
  ["Ha", "ᬳ"], ["Na", "ᬦ"], ["Ca", "ᬘ"], ["Ra", "ᬭ"], ["Ka", "ᬓ"], ["Da", "ᬤ"],
  ["Ta", "ᬢ"], ["Sa", "ᬲ"], ["Wa", "ᬯ"], ["La", "ᬮ"], ["Ma", "ᬫ"], ["Ga", "ᬕ"],
  ["Ba", "ᬩ"], ["Nga", "ᬗ"], ["Pa", "ᬧ"], ["Ja", "ᬚ"], ["Ya", "ᬬ"], ["Nya", "ᬜ"],
];

const suara = [
  ["A", "ᬅ"], ["I", "ᬇ"], ["U", "ᬉ"], ["E", "ᬏ"], ["O", "ᬑ"],
  ["Ai", "ᬐ"], ["Au", "ᬒ"], ["Ra", "ᬋ"], ["La", "ᬍ"],
];

const angka = [
  ["0", "᭐"], ["1", "᭑"], ["2", "᭒"], ["3", "᭓"], ["4", "᭔"],
  ["5", "᭕"], ["6", "᭖"], ["7", "᭗"], ["8", "᭘"], ["9", "᭙"],
];

function Section({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: string[][];
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
            {subtitle}
          </div>
          <h2 className="mt-2 font-display text-4xl">{title}</h2>
        </div>
        <div className="hidden text-sm text-muted-foreground md:block">
          {items.length} karakter
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9">
        {items.map(([latin, bali]) => (
          <div key={latin} className="aksara-tile">
            <span className="font-display text-4xl text-marron">{bali}</span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {latin}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AksaraPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
          Sasuluh · Aksara
        </div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Aksara Bali</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Aksara Bali adalah huruf tradisional yang berkembang dari aksara
          Pallawa. Terdiri dari <em>wianjana</em> (konsonan), <em>suara</em>
          {" "}(vokal), dan angka Bali.
        </p>
      </section>

      <div className="bali-divider mx-auto max-w-3xl" />

      <Section title="Aksara Wianjana" subtitle="Konsonan Dasar" items={wianjana} />
      <Section title="Aksara Suara" subtitle="Vokal" items={suara} />
      <Section title="Angka Bali" subtitle="Numeral" items={angka} />

      <section className="mx-auto max-w-4xl px-6 pb-16">
        <div className="card-ornate rounded-2xl p-10 text-center">
          <div className="font-display text-3xl text-marron">ᬒᬁ</div>
          <p className="mt-3 text-muted-foreground">
            Latih penulisan aksara dengan modul interaktif kami — segera hadir.
          </p>
        </div>
      </section>
    </main>
  );
}
