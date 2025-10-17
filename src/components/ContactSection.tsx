export default function ContactSection() {
  return (
    <section id="contact" className="bg-gray-100 dark:bg-gray-800 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Get in Touch
        </h3>
        <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Email
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                info@motherental.com
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Phone
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                +1 (555) 123-4567
              </p>
            </div>
          </div>
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Address
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              123 Rental Street, City, State 12345
            </p>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Contact us to schedule a viewing or ask any questions about our available rooms.
          </p>
        </div>
      </div>
    </section>
  );
}
