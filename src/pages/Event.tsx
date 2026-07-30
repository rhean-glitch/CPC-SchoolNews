import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function Events() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
        <h1 className="text-4xl font-bold text-gray-900">
          Upcoming Events
        </h1>

        <p className="mt-4 text-gray-600">
          Stay informed about upcoming school events, seminars,
          volunteer activities, and student programs.
        </p>
      </main>

      <Footer />
    </>
  );
}