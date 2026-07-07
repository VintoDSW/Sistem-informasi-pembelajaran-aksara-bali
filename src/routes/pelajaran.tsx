import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pelajaran")({
  head: () => ({
    meta: [
      { title: "Pelajaran — Sasuluh Bali" },
      {
        name: "description",
        content:
          "Modul pembelajaran Bahasa Bali: sapaan, angka, keluarga, unggah-ungguh basa, dan percakapan sehari-hari.",
      },
      { property: "og:title", content: "Pelajaran Bahasa Bali — Sasuluh Bali" },
      {
        property: "og:description",
        content: "Belajar Bahasa Bali dari tingkat dasar hingga mahir.",
      },
    ],
  }),
  component: PelajaranPage,
});

const levels = [
  {
    level: "Pamula",
    subtitle: "Tingkat Dasar",
    lessons: [
      { title: "Sapaan & Perkenalan", desc: "Om Swastyastu, Rahajeng Semeng, Wastan tiang…", duration: "10 mnt" },
      { title: "Angka 1–100", desc: "Besik, dua, telu, papat, lima…", duration: "12 mnt" },
      { title: "Keluarga (Kulawarga)", desc: "Bapa, Meme, Beli, Mbok, Adi…", duration: "15 mnt" },
      { title: "Warna & Bentuk", desc: "Barak, gadang, kuning, selem, putih…", duration: "10 mnt" },
    ],
  },
  {
    level: "Madya",
    subtitle: "Tingkat Menengah",
    lessons: [
      { title: "Unggah-ungguh Basa", desc: "Kasar, Madya, Alus Sor, Alus Singgih.", duration: "20 mnt" },
      { title: "Percakapan di Pasar", desc: "Tawar-menawar dengan bahasa yang santun.", duration: "18 mnt" },
      { title: "Aktivitas Sehari-hari", desc: "Bangun, mandi, makan, kerja, tidur.", duration: "15 mnt" },
    ],
  },
  {
    level: "Utama",
    subtitle: "Tingkat Lanjut",
    lessons: [
      { title: "Membaca Lontar", desc: "Latihan membaca teks aksara Bali.", duration: "25 mnt" },
      { title: "Geguritan & Kekawin", desc: "Pengenalan sastra klasik Bali.", duration: "30 mnt" },
      { title: "Bahasa Upacara", desc: "Kosakata dalam konteks keagamaan.", duration: "22 mnt" },
    ],
  },
];

const vocab = [
  { bali: "Rahajeng semeng", id: "Selamat pagi" },
  { bali: "Suksma", id: "Terima kasih" },
  { bali: "Sami-sami", id: "Sama-sama" },
  { bali: "Punapi gatra?", id: "Apa kabar?" },
  { bali: "Becik-becik", id: "Baik-baik" },
  { bali: "Ampura", id: "Maaf" },
];

function PelajaranPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
          Kurikulum
        </div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Pelajaran Basa Bali</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Belajar bertahap dari <em>pamula</em>, <em>madya</em>, hingga <em>utama</em>.
          Setiap modul memuat kosakata, dialog, dan latihan.
        </p>
      </section>

      <div className="bali-divider mx-auto max-w-3xl" />

      {levels.map((lv) => (
        <section key={lv.level} className="mx-auto max-w-6xl px-6 py-12">
          <div className="mb-8 flex items-baseline justify-between border-b border-border pb-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
                {lv.subtitle}
              </div>
              <h2 className="mt-1 font-display text-4xl">{lv.level}</h2>
            </div>
            <span className="text-sm text-muted-foreground">
              {lv.lessons.length} pelajaran
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lv.lessons.map((l, i) => (
              <article
                key={l.title}
                className="card-ornate rounded-xl p-6 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="font-display text-2xl text-marron">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-marron">
                    {l.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl">{l.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{l.desc}</p>
                <button className="mt-5 text-sm font-semibold text-marron hover:underline">
                  Mulai pelajaran →
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="card-ornate rounded-2xl p-10">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
            Kosakata Pilihan
          </div>
          <h2 className="mt-2 font-display text-3xl">Frasa sehari-hari</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {vocab.map((v) => (
              <div
                key={v.bali}
                className="flex items-center justify-between rounded-lg border border-border/70 bg-cream/60 px-5 py-4"
              >
                <span className="font-display text-lg text-ink">{v.bali}</span>
                <span className="text-sm text-muted-foreground">{v.id}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
