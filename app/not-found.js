import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="lost">
      <img src="/img/logo-light.webp" alt="La Luz" width="210" height="149" />
      <h1>This page has gone dark</h1>
      <p>The link is old or mistyped. The food, the music and the booking form are all on the main page.</p>
      <Link className="btn flame" href="/" prefetch={false}>Back to La Luz</Link>
    </main>
  );
}
