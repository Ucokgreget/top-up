import { useNavigate } from "react-router-dom";

export default function GameList() {

    const navigate = useNavigate();
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto w-full">
      <h2 className="text-3xl font-bold text-center mb-12">
        Daftar Game Populer
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game1/80/80.jpg"
            alt="Mobile Legends"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">Mobile Legends</h3>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game2/80/80.jpg"
            alt="Free Fire"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">Free Fire</h3>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game3/80/80.jpg"
            alt="Genshin Impact"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">Genshin Impact</h3>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game4/80/80.jpg"
            alt="PUBG Mobile"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">PUBG Mobile</h3>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game5/80/80.jpg"
            alt="Arena of Valor"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">Arena of Valor</h3>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center hover:bg-gray-700 transition duration-300 cursor-pointer">
          <img
            src="https://picsum.photos/seed/game6/80/80.jpg"
            alt="Valorant"
            className="w-16 h-16 rounded-md mb-3"
          />
          <h3 className="font-medium text-sm">Valorant</h3>
        </div>
      </div>
    </section>
  );
}
