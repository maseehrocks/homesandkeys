export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.4em] text-neutral-400">
        Homes & Keys
      </p>

      <h1 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
        Discover North Bangalore's
        <span className="block text-neutral-400">
          Most Promising Properties
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg text-neutral-300">
        Curated premium plots, villas, apartments and investment
        opportunities across Devanahalli, IVC Road and the fast-growing
        corridors of North Bangalore.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button className="rounded-full bg-white px-8 py-3 font-semibold text-black">
          Explore Projects
        </button>

        <button className="rounded-full border border-white px-8 py-3 font-semibold">
          Contact Us
        </button>
      </div>
    </section>
  );
}