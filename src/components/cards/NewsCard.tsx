type NewsCardProps = {
  image: string;
  title: string;
  date: string;
  description?: string;
  variant?: "featured" | "compact";
};

export function NewsCard({
  image,
  title,
  date,
  description,
  variant = "compact",
}: NewsCardProps) {
  if (variant === "featured") {
    return (
      <article className="relative h-[520px] overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute bottom-0 p-8 text-white">
          <p className="text-sm">{date}</p>

          <h3 className="mt-3 text-3xl font-bold leading-tight">
            {title}
          </h3>

          <p className="mt-4 text-gray-200">
            {description}
          </p>

          <button className="mt-6 font-semibold text-blue-300">
            Read More →
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex gap-4 rounded-xl bg-white p-3 shadow-md">
      <img
        src={image}
        alt={title}
        className="h-28 w-36 rounded-lg object-cover"
      />

      <div>
        <p className="text-sm text-blue-700">{date}</p>

        <h3 className="mt-2 font-semibold leading-6">
          {title}
        </h3>

        <button className="mt-3 text-sm font-medium text-blue-700">
          Read More →
        </button>
      </div>
    </article>
  );
}