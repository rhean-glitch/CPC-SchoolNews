type EventCardProps = {
  title: string;
  date: string;
  description: string;
};

export function EventCard({
  title,
  date,
  description,
}: EventCardProps) {
  return (
    <article className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition">
      <p className="text-sm font-semibold text-blue-700">{date}</p>

      <h3 className="mt-2 text-xl font-bold">{title}</h3>

      <p className="mt-3 text-gray-600">{description}</p>
    </article>
  );
}