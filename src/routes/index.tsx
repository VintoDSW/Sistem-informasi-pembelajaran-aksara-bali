import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/bali-hero.jpg";
import danceImg from "@/assets/bali-dance.jpg";
import lontarImg from "@/assets/aksara-lontar.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const stats = [
  { value: "500+", label: "Kosakata" },
  { value: "47", label: "Aksara Bali" },
  { value: "24", label: "Pelajaran" },
  { value: "12", label: "Modul Budaya" },
];

const features = [
  {
    title: "Basa Bali",
    desc: "Belajar unggah-ungguh basa: Alus, Madya, dan Kasar dengan contoh percakapan sehari-hari.",
    icon: "ᬩ",
    link: "/basa-bali",
  },
  {
    title: "Aksara Bali",
    desc: "Kenali 18 aksara wianjana dan 14 aksara suara lengkap dengan cara penulisannya.",
    icon: "ᬳ",
    link: "/aksara",
  },
  {
    title: "Budaya & Sastra",
    desc: "Menjelajahi geguritan, kekawin, dan cerita rakyat Bali yang penuh kearifan lokal.",
    icon: "ᬓ",
    link: "/tentang",
  },
];

const aksaraPreview = [
  { latin: "Ha", bali: "ᬳ" },
  { latin: "Na", bali: "ᬦ" },
  { latin: "Ca", bali: "ᬘ" },
  { latin: "Ra", bali: "ᬭ" },
  { latin: "Ka", bali: "ᬓ" },
  { latin: "Da", bali: "ᬤ" },
  { latin: "Ta", bali: "ᬢ" },
  { latin: "Sa", bali: "ᬲ" },
  { latin: "Wa", bali: "ᬯ" },
  { latin: "La", bali: "ᬮ" },
  { latin: "Ma", bali: "ᬫ" },
  { latin: "Ga", bali: "ᬕ" },
];

function Index() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-marron/30 bg-cream/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-marron">
              <span>✦</span> Om Swastyastu
            </div>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-ink md:text-6xl lg:text-7xl">
              Malajah <em className="text-marron">Basa</em> lan{" "}
              <em className="text-marron">Aksara</em> Bali
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Sistem pembelajaran interaktif untuk memahami bahasa dan aksara Bali —
              dari kosakata dasar, unggah-ungguh basa, hingga membaca lontar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/pelajaran" className="btn-primary">Mulai Pelajaran →</Link>
              <Link to="/aksara" className="btn-outline">Jelajahi Aksara</Link>
            </div>

            <dl className="mt-12 grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl font-bold text-marron md:text-4xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/40 to-marron/20 blur-2xl" />
            <div className="card-ornate relative overflow-hidden rounded-2xl">
              <img
                src={heroImg}
                alt="Gerbang candi bentar tradisional Bali saat matahari terbenam"
                width={1600}
                height={1000}
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6">
                <div className="font-display text-2xl text-cream">Rahajeng Rauh</div>
                <div className="text-sm text-cream/80">Selamat datang di jagat basa Bali</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bali-divider mx-auto max-w-4xl" />

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
            Tri Pramana
          </div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">
            Tiga jalan mengenal Bali
          </h2>
          <p className="mt-4 text-muted-foreground">
            Setiap modul dirancang mengikuti prinsip <em>“masa, guna, karana”</em> —
            konteks, kegunaan, dan makna.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="card-ornate group rounded-2xl p-8 transition-transform hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-marron to-gold text-3xl text-cream shadow-lg">
                {f.icon}
              </div>
              <h3 className="mt-6 font-display text-2xl text-ink">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
              <Link to={f.link} className="mt-6 inline-block text-sm font-semibold text-marron hover:underline">
                Pelajari →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* AKSARA PREVIEW */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-4 gap-3">
              {aksaraPreview.map((a) => (
                <div key={a.latin} className="aksara-tile">
                  <span className="font-display text-3xl text-marron">{a.bali}</span>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">
                    {a.latin}
                  </span>
                </div>
              ))}
            </div>
            <Link to="/aksara" className="btn-outline mt-6">
              Lihat semua 47 aksara →
            </Link>
          </div>

          <div className="order-1 md:order-2">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
              Aksara Wianjana
            </div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Warisan dari <em className="text-marron">lontar</em> ke layar
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Aksara Bali telah digunakan sejak abad ke-11 untuk menulis lontar,
              prasasti, dan naskah suci. Sekarang kamu dapat mempelajarinya dengan
              cara yang lebih akrab — satu aksara setiap hari.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-marron/25">
              <img
                src={lontarImg}
                alt="Aksara Bali tertulis di daun lontar"
                loading="lazy"
                width={1200}
                height={900}
                className="h-64 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CULTURE STRIP */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="card-ornate relative overflow-hidden rounded-3xl">
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-2">
              <img
                src={danceImg}
                alt="Penari Legong dalam kostum tradisional Bali"
                loading="lazy"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-10 md:col-span-3 md:p-14">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
                Sastra & Budaya
              </div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Basa adalah jiwa budaya
              </h2>
              <blockquote className="mt-6 border-l-2 border-marron pl-5 font-display text-2xl italic leading-snug text-ink">
                “Sing ada basa, sing ada budaya.”
              </blockquote>
              <p className="mt-4 text-muted-foreground">
                Kutipan sederhana yang mengingatkan kita bahwa menjaga bahasa Bali
                sama dengan menjaga tarian, upacara, dan filosofi Tri Hita Karana
                yang menopang kehidupan orang Bali.
              </p>
              <Link to="/tentang" className="btn-primary mt-8">
                Pelajari Filosofi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-12 text-center">
        <div className="card-ornate rounded-2xl p-12">
          <div className="font-display text-2xl text-marron">ᬒᬁ ᬰᬵᬦ᭄ᬢᬶ ᬰᬵᬦ᭄ᬢᬶ ᬰᬵᬦ᭄ᬢᬶ ᬒᬁ</div>
          <h2 className="mt-4 font-display text-4xl">Siap memulai perjalananmu?</h2>
          <p className="mt-3 text-muted-foreground">
            Bergabunglah dengan ribuan pelajar yang melestarikan basa Bali.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/pelajaran" className="btn-primary">Mulai Gratis</Link>
            <Link to="/aksara" className="btn-outline">Coba Aksara</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
