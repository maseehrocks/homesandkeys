export default function Header() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-800 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div className="text-xl font-bold tracking-wider">
          Homes & Keys
        </div>

        <div className="hidden gap-8 md:flex">
          <a href="#" className="text-neutral-300 hover:text-white">
            Home
          </a>

          <a href="#" className="text-neutral-300 hover:text-white">
            Projects
          </a>

          <a href="#" className="text-neutral-300 hover:text-white">
            About
          </a>

          <a href="#" className="text-neutral-300 hover:text-white">
            Contact
          </a>
        </div>

        <button className="rounded-full border border-white px-5 py-2 text-sm">
          Enquire Now
        </button>
      </div>
    </nav>
  );
}