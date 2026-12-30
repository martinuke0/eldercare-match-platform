import RequestForm from '@/components/RequestForm';
import AideList from '@/components/AideList';

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-teal-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">ElderCare Match</h1>
        <p className="text-xl">Reliable home aides for seniors in shortage areas like Florida.</p>
      </header>

      <section className="max-w-5xl mx-auto py-12 px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Available Aides</h2>
            <AideList />
          </div>
          <RequestForm />
        </div>
      </section>
    </main>
  );
}
