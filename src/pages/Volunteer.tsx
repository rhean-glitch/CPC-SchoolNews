import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function Volunteer() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
        <h1 className="text-4xl font-bold text-gray-900">
          Become a Volunteer
        </h1>

        <p className="mt-4 text-gray-600">
          Join our volunteer team and help organize school activities,
          outreach programs, and campus events.
        </p>
      </main>

      <Footer />
    </>
  );
}