import Hero from '../components/Hero';
import Features from '../components/Features';
import InfoSection from '../components/InfoSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <main className="flex-grow">
        <Hero />
        <Features />
        <InfoSection />
      </main>
    </div>
  );
}
