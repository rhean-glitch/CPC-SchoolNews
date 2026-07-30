import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import heroImage from "@/assets/hero/hero.png";

export function Hero() {
  return (
    <section className="relative h-[680px] overflow-hidden">

      {/* Background */}
      <img
        src={heroImage}
        alt="Cordova Public College"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#052B73]/95 via-[#0A3E96]/75 to-transparent"></div>

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-8">

        <div className="max-w-2xl">

          <h1 className="text-5xl font-extrabold leading-tight text-white">
            Cordova Public College
          </h1>

          <h2 className="mt-2 text-2xl font-semibold text-white">
            School News Portal
          </h2>

          <p className="mt-8 max-w-lg text-xl leading-9 text-blue-100">
            Stay updated with the latest announcements,
            campus events, achievements, and academic
            updates from Cordova Public College.
          </p>

          <div className="mt-10">

           <Button className="flex items-center gap-2 px-7 py-4 text-lg">
             Explore News
            <ArrowRight size={10} />
            </Button>

          </div>

        </div>

      </div>

    </section>
  );
}