import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  metadataBase: new URL('https://vuxthang10.github.io'),
  title: 'Blazzie — 100-Mile Trail Preparation',
  description:
    'Nhật ký huấn luyện chạy trail 100 mile lấy giải đấu mục tiêu làm trung tâm: Races đặt yêu cầu, Training xếp bài có duyệt tay, Dashboard đo tích luỹ km và m D+.',
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE_PATH}/icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Blazzie — 100-Mile Trail Preparation',
    description:
      'Tích luỹ km & m D+, lịch tập 100M có duyệt tay, bản đồ giải phẫu và phân tích GPX/Review từ Coros MCP.',
    images: [{ url: `${BASE_PATH}/og.png`, width: 1200, height: 630, alt: 'Blazzie 100-Mile Trail App' }],
    type: 'website',
    locale: 'vi_VN',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#012D1D' },
    { media: '(prefers-color-scheme: dark)', color: '#09130F' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${archivo.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--ground)] text-[var(--ink)] font-sans selection:bg-[var(--accent-soft)] selection:text-[var(--ink)]">
        <noscript>
          <div style={{ padding: '16px', background: '#012D1D', color: '#FFFFFF', fontSize: '14px' }}>
            Blazzie cần bật JavaScript để tương tác với biểu đồ tích luỹ, bản đồ giải phẫu và phân tích GPX.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
