export function GallerySection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-3xl font-bold">
          Campus Gallery
        </h2>

        <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-4">
          <div className="h-52 rounded-xl bg-gray-300"></div>
          <div className="h-52 rounded-xl bg-gray-300"></div>
          <div className="h-52 rounded-xl bg-gray-300"></div>
          <div className="h-52 rounded-xl bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
}