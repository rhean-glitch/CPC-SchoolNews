import { ArrowRight } from "lucide-react";

import featured from "@/assets/news/featured.jpg";
import news1 from "@/assets/news/news1.png";
import news2 from "@/assets/news/news2.png";
import news3 from "@/assets/news/news3.jpg";

import { NewsCard } from "@/components/cards/NewsCard";

export function NewsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-4xl font-bold">
            Latest News
          </h2>

          <button className="flex items-center gap-2 text-blue-700 font-semibold">
            View All
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

          <NewsCard
            variant="featured"
            image={featured}
            title="Cordova Public College Opens New Academic Year"
            date="July 30, 2026"
            description="Thousands of students gathered for the opening ceremony of the new academic year."
          />

          <div className="space-y-6">

            <NewsCard
              image={news1}
              title="Gorrero Places 2nd Runner-Up in ALCU 7-ICL 2026 Best Muse"
              date="June 18, 2026"
            />

            <NewsCard
              image={news2}
              title="E-SPORT|CPC MLB squad secures ruuner up finish at ALCU-7 ICL 2026"
              date="June 21, 2026"
            />

            <NewsCard
              image={news3}
              title="Feeding Proram Activity "
              date="July 01, 2026"
            />

          </div>

        </div>
      </div>
    </section>
  );
}