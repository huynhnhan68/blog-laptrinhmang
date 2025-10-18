import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Lập Trình Mạng",
  description: "Chia sẻ kiến thức về lập trình mạng, backend và phát triển web.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const year = new Date().getFullYear();

  return (
    <html lang="vi">
      <body
        className="min-h-screen text-gray-100 bg-fixed bg-cover bg-center relative"
        style={{
          backgroundImage: "url('/images/banner-bg.jpg')",
        }}
      >
        {/* Overlay mờ để nội dung nổi bật */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] -z-10"></div>

        {/* HEADER */}
        <header className="bg-gray-900/90 text-white shadow-md sticky top-0 z-50 backdrop-blur-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            {/* Logo */}
            <a
              href="/"
              className="text-lg md:text-xl font-semibold tracking-wide hover:text-blue-400 transition"
            >
              💻 Blog Lập Trình Mạng
            </a>

            {/* Menu */}
            <div className="flex gap-6 text-sm md:text-base font-medium">
              <a href="/" className="hover:text-blue-400 transition">
                Trang chủ
              </a>
              <a href="/blog" className="hover:text-blue-400 transition">
                Blog
              </a>
              <a href="/about" className="hover:text-blue-400 transition">
                Giới thiệu
              </a>
              <a href="/contact" className="hover:text-blue-400 transition">
                Liên hệ
              </a>
            </div>
          </nav>
        </header>

        {/* NỘI DUNG */}
        <main className="min-h-screen max-w-6xl mx-auto px-6 py-10 bg-white/90 text-gray-900 rounded-2xl shadow-md my-8">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-900/90 text-center py-5 text-gray-300 text-sm border-t border-gray-700 backdrop-blur-md">
          © {year} Blog Lập Trình Mạng — Chia sẻ kiến thức & đam mê.
        </footer>
      </body>
    </html>
  );
}
