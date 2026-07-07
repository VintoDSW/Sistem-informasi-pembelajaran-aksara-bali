import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang — Sasuluh Bali" },
      {
        name: "description",
        content:
          "Sasuluh Bali adalah platform pembelajaran Bahasa dan Aksara Bali yang berkomitmen melestarikan warisan budaya Bali.",
      },
      { property: "og:title", content: "Tentang Sasuluh Bali" },
      {
        property: "og:description",
        content: "Misi kami: menjaga basa Bali agar tetap hidup di era digital.",
      },
    ],
  }),
  component: TentangPage,
});

const values = [
  {
    title: "Parahyangan",
    desc: "Menghormati nilai spiritual dalam setiap materi pembelajaran.",
  },
  {
    title: "Pawongan",
    desc: "Membangun komunitas pelajar basa Bali yang saling mendukung.",
  },
  {
    title: "Palemahan",
    desc: "Mengaitkan bahasa dengan alam dan lingkungan Bali.",
  },
];

function TentangPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
          Tentang Kami
        </div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">
          Nglestariang <em className="text-marron">Basa Bali</em>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Sasuluh Bali lahir dari kekhawatiran bahwa generasi muda semakin
          jarang menggunakan bahasa ibu mereka. Kami percaya teknologi bisa
          menjadi jembatan agar basa Bali tetap hidup — bukan sebagai peninggalan,
          melainkan sebagai bahasa yang terus tumbuh.
        </p>
      </section>

      <div className="bali-divider mx-auto max-w-3xl" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
            Tri Hita Karana
          </div>
          <h2 className="mt-2 font-display text-4xl">Filosofi kami</h2>
          <p className="mt-3 text-muted-foreground">
            Tiga hubungan harmonis yang menuntun setiap keputusan desain dan konten.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <article key={v.title} className="card-ornate rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-marron text-2xl text-cream">
                ᬒᬁ
              </div>
              <h3 className="mt-5 font-display text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="card-ornate rounded-2xl p-10 md:p-14">
          <h2 className="font-display text-3xl">Misi Kami</h2>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <span className="mt-1 text-marron">✦</span>
              Menyediakan sumber pembelajaran Bahasa Bali yang mudah diakses, gratis, dan berkualitas.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-marron">✦</span>
              Mendokumentasikan aksara Bali dalam bentuk digital yang tahan zaman.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-marron">✦</span>
              Mengangkat karya sastra Bali klasik dan kontemporer.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-marron">✦</span>
              Membangun komunitas semeton yang aktif dalam pelestarian budaya.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
