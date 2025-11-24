import { ModeToggle } from "./mode-toggle";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            MotheRental
          </h1>
            <div className="flex gap-4 items-center">
            <a 
              href="#rooms" 
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
            >
              Rooms
            </a>
            <a 
              href="#contact" 
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
            >
              Contact
            </a>
            <ModeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
