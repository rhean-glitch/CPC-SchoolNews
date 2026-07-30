import { Button } from "@/components/ui/Button";

export function VolunteerSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-bold">
          Become a Volunteer
        </h2>

        <p className="mt-6 text-gray-600">
          Help organize school activities, assist during campus events,
          and make a positive impact in our community.
        </p>

        <Button className="mt-8">
          Apply Now
        </Button>
      </div>
    </section>
  );
}