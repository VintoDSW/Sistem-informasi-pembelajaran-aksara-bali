import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/basa-bali")({
  head: () => ({
    meta: [
      { title: "Basa Bali (Unggah-ungguh Basa) — Sasuluh Bali" },
      {
        name: "description",
        content:
          "Pelajari unggah-ungguh basa Bali: tingkatan bahasa Alus, Madya, dan Kasar beserta contoh penggunaannya.",
      },
    ],
  }),
  component: BasaBaliPage,
});

const levels = [
  {
    title: "Basa Alus Singgih",
    desc: "Digunakan untuk berbicara dengan atau membicarakan orang yang dihormati (sulinggih, pejabat, orang tua). Kosakata yang digunakan sangat halus dan meninggikan lawan bicara.",
    icon: "ᬲᬶ",
    examples: [
      { bali: "Ida merayunan ring loji.", id: "Beliau makan di ruang tamu." },
      { bali: "Ratu sampun rauh?", id: "Apakah Anda sudah datang?" },
    ],
  },
  {
    title: "Basa Alus Sor",
    desc: "Digunakan untuk merendahkan diri sendiri saat berbicara dengan orang yang dihormati. Bertujuan untuk menunjukkan rasa hormat yang tinggi kepada lawan bicara.",
    icon: "ᬲᭀ",
    examples: [
      { bali: "Titiang nunas pamit riin.", id: "Saya mohon pamit dulu." },
      { bali: "Titiang sampun nunas ring paon.", id: "Saya sudah makan di dapur." },
    ],
  },
  {
    title: "Basa Madya",
    desc: "Bahasa penengah yang sopan namun tidak terlalu kaku. Sering digunakan dalam percakapan sehari-hari dengan orang yang seumuran atau baru dikenal.",
    icon: "ᬫ",
    examples: [
      { bali: "Tiang lakar kema jani.", id: "Saya akan ke sana sekarang." },
      { bali: "Ampura, tiang ten uning.", id: "Maaf, saya tidak tahu." },
    ],
  },
  {
    title: "Basa Kasar",
    desc: "Digunakan untuk hewan, saat marah, atau dalam konteks yang sangat akrab dan santai antar sahabat dekat. Kurang sopan jika digunakan sembarangan.",
    icon: "ᬓ",
    examples: [
      { bali: "Cang sing nyak kema.", id: "Aku tidak mau ke sana." },
      { bali: "Naskleng, apa kal gaé?", id: "Sialan, apa yang akan dikerjakan?" },
    ],
  },
];

function BasaBaliPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-marron">
          Sasuluh · Basa
        </div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">
          Unggah-ungguh <em className="text-marron">Basa</em>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Bahasa Bali memiliki tingkatan <em>(sor singgih)</em> yang digunakan sesuai 
          dengan siapa kita berbicara. Sistem ini mencerminkan tingginya nilai 
          penghormatan dan etika dalam budaya Bali.
        </p>
      </section>

      <div className="bali-divider mx-auto max-w-3xl" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {levels.map((level, idx) => (
            <article key={level.title} className="card-ornate flex flex-col rounded-3xl p-8 md:p-10">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-marron to-gold text-4xl text-cream shadow-lg">
                  {level.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-widest text-marron/80">
                    Tingkat {idx + 1}
                  </div>
                  <h2 className="font-display text-3xl text-ink">{level.title}</h2>
                </div>
              </div>
              
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {level.desc}
              </p>

              <div className="mt-auto pt-8">
                <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-marron">
                  Contoh Percakapan
                </div>
                <div className="space-y-3">
                  {level.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-border/50 bg-cream/50 p-4">
                      <div className="font-display text-xl font-medium text-ink">
                        "{ex.bali}"
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {ex.id}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="card-ornate rounded-2xl p-10 text-center">
          <h2 className="font-display text-3xl">Pentingnya Konteks</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Dalam mempelajari bahasa Bali, memahami <em>siapa</em> yang berbicara, 
            <em>dengan siapa</em> berbicara, dan <em>siapa</em> yang dibicarakan 
            sama pentingnya dengan menguasai tata bahasa.
          </p>
        </div>
      </section>
    </main>
  );
}
