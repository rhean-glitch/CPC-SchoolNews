import { EventCard } from "@/components/cards/EventCard";

const events = [
  {
    title: "Tree Planting Activity",
    date: "August 15, 2026",
    description:
      "Help make our campus greener by joining our annual tree planting activity.",
  },
  {
    title: "Campus Clean-Up Drive",
    date: "August 22, 2026",
    description:
      "Volunteer with fellow students to keep the campus clean and beautiful.",
  },
  {
    title: "Freshmen Orientation",
    date: "September 1, 2026",
    description:
      "Welcome and assist new students during the orientation program.",
  },
];

export function EventsSection() {
  return (
    <section className="bg-slate-100 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Upcoming Events
          </h2>

          <p className="mt-2 text-gray-600">
            Participate in school activities and volunteer opportunities.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.title}
              title={event.title}
              date={event.date}
              description={event.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}