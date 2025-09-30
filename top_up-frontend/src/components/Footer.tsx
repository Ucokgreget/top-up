export default function Footer() {
  return (
    <footer className="mt-auto bg-gray-800 py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-4">apalahTopUp</h3>
          <p className="text-gray-400">
            Platform top up game terpercaya dengan harga murah dan proses cepat.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Kontak Kami</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <i className="fas fa-envelope mr-2"></i> support@apalahtopup.com
            </li>
            <li>
              <i className="fas fa-phone mr-2"></i> +62 123 456 7890
            </li>
            <li>
              <i className="fas fa-map-marker-alt mr-2"></i> Jakarta, Indonesia
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-facebook-f text-xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition duration-300"
            >
              <i className="fab fa-discord text-xl"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
        <p>&copy; 2023 apalahTopUp. All rights reserved.</p>
      </div>
    </footer>
  );
}
