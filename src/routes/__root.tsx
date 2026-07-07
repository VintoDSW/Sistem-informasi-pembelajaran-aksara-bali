import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="bali-bg flex min-h-screen items-center justify-center px-4">
      <div className="card-ornate max-w-md rounded-xl p-10 text-center">
        <h1 className="text-7xl font-bold text-marron">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Halaman tan kepanggih</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Halaman sane rereh druene nenten wenten iriki.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Mawali ka Beranda
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="bali-bg flex min-h-screen items-center justify-center px-4">
      <div className="card-ornate max-w-md rounded-xl p-10 text-center">
        <h1 className="text-xl font-semibold">Halaman puniki tan prasida katampilang</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Wenten pikobet. Ledangang refresh utawi mawali ka beranda.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Coba Malih
          </button>
          <a href="/" className="btn-outline">Beranda</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sasuluh Bali — Belajar Bahasa & Aksara Bali" },
      {
        name: "description",
        content:
          "Sistem informasi pembelajaran Bahasa Bali dan Aksara Bali. Belajar kosakata, unggah-ungguh basa, aksara wianjana, dan budaya Bali secara interaktif.",
      },
      { name: "author", content: "Sasuluh Bali" },
      { property: "og:title", content: "Sasuluh Bali — Belajar Bahasa & Aksara Bali" },
      {
        property: "og:description",
        content:
          "Platform pembelajaran Bahasa Bali dan Aksara Bali dengan pendekatan interaktif dan konteks budaya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-marron text-cream shadow-md">
            <span className="font-display text-xl font-bold">ᬅ</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-marron">Sasuluh Bali</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Basa · Aksara · Budaya
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link to="/" className="hover:text-marron">Beranda</Link>
          <Link to="/pelajaran" className="hover:text-marron">Pelajaran</Link>
          <Link to="/basa-bali" className="hover:text-marron">Basa Bali</Link>
          <Link to="/aksara" className="hover:text-marron">Aksara</Link>
          <Link to="/tentang" className="hover:text-marron">Tentang</Link>
        </nav>
        <Link to="/pelajaran" className="btn-primary hidden md:inline-flex">Mulai Belajar</Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-cream/70">
      <div className="bali-divider" />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-marron text-cream">
              <span className="font-display text-lg font-bold">ᬅ</span>
            </div>
            <span className="font-display text-lg font-bold text-marron">Sasuluh Bali</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Nglestariang basa lan aksara Bali antuk teknologi modern.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-marron">
            Navigasi
          </div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/pelajaran" className="hover:text-marron">Pelajaran</Link></li>
            <li><Link to="/basa-bali" className="hover:text-marron">Basa Bali</Link></li>
            <li><Link to="/aksara" className="hover:text-marron">Aksara Bali</Link></li>
            <li><Link to="/tentang" className="hover:text-marron">Tentang Kami</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-marron">
            Kontak
          </div>
          <p className="text-sm text-muted-foreground">Denpasar, Bali · Indonesia</p>
          <p className="text-sm text-muted-foreground">halo@sasuluhbali.id</p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Sasuluh Bali. Rahajeng Semeton.</p>
        <p className="mt-1">Created by : Vinto Dhammanda</p>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="bali-bg min-h-screen">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
