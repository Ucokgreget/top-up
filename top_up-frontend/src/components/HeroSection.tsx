export default function HeroSection() {
  return (
    <section className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-800 via-purple-900 to-indigo-900">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">apalahTopUp</h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Solusi Top Up Game Tercepat & Terpercaya
        </p>
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
          Mulai Top Up Sekarang
        </button>
      </div>
    </section>
  );
}
