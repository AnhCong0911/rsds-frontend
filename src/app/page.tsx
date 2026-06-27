import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <main>
      <Header />
      <section style={{ padding: "2rem" }}>
        <h1>Welcome to RSDS</h1>
        <p>Enterprise multi-repo frontend — Next.js App Router scaffold.</p>
      </section>
    </main>
  );
}
