"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <section className="status-card" role="alert">
        <p>Something went wrong while loading ShipYard.</p>
        <button onClick={() => reset()}>Try again</button>
      </section>
    </main>
  );
}
