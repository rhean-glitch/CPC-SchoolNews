import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

export default function News() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-20 min-h-screen">
        <h1 className="text-4xl font-bold text-gray-900">
          School News
        </h1>

        <p className="mt-4 text-gray-600">
          Read the latest news, announcements, and campus updates from
          Cordova Public College.
        </p>
      </main>

      <Footer />
    </>
  );
}