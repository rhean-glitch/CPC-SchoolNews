import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function About() {
  return (
    <>
      <Header />

      <main className="max-w-5xl mx-auto px-6 py-20 min-h-screen">
        <h1 className="text-4xl font-bold text-gray-900">
          About
        </h1>

        <p className="mt-6 text-gray-600 leading-8">
          The School News & Volunteer Portal is designed to keep students
          informed with the latest campus news while encouraging participation
          in volunteer activities and school events.
        </p>
      </main>

      <Footer />
    </>
  );
}