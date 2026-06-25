import HomePage from "@/components/pages/HomePage";


export const dynamic = "force-dynamic";


/** SSR shell — client landing sections in HomePage */
export default function Home() {
  return (
    <div className="app-shell">
      <div className="app-shell-overlay" aria-hidden />
      <HomePage />
    </div>
  );
}
