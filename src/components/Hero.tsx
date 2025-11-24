export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556020685-ae41abfc9365?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-extrabold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Find Your Perfect Room
          </h2>
          <p className="text-xl sm:text-2xl mb-10 text-blue-100 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            Comfortable, affordable, and conveniently located rental rooms tailored for your lifestyle.
          </p>
          <div className="flex justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <a
              href="#rooms"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Browse Rooms
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
