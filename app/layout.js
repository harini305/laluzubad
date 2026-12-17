import './globals.css';

export const metadata = {
  metadataBase: new URL('https://laluzubud.vercel.app'),
  title: 'La Luz Ubud | Mexican restaurant with live music in Penestanan, Bali',
  description: 'Tacos, arak cocktails, live music, movie nights and improv in an open-air room in Penestanan, Ubud. Open daily. Book a table on WhatsApp.',
  openGraph: { title: 'La Luz Ubud', description: 'Come for tacos, stay for the stories.', images: ['/og.jpg'] },
};
export const viewport = { themeColor: '#3A141A' };

const ld = {
  '@context': 'https://schema.org', '@type': 'Restaurant', name: 'La Luz Ubud', servesCuisine: 'Mexican',
  telephone: '+6281338963668', email: 'marketing@laluzubud.com',
  address: { '@type': 'PostalAddress', streetAddress: 'Jl. Penestanan, Sayan', addressLocality: 'Ubud', addressRegion: 'Bali', postalCode: '80571', addressCountry: 'ID' },
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/londrina-solid-400.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
