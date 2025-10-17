export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Find Your Perfect Room
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Comfortable, affordable, and conveniently located rental rooms
          </p>
          <a
            href="#rooms"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition shadow-lg"
          >
            Browse Available Rooms
          </a>
        </div>
      </div>
    </section>
  );
}
