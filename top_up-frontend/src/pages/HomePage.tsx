import Footer from "../components/Footer";
import GameList from "../components/GameList";
import HeroSection from "../components/HeroSection";

export default function Homepage() {
  return (
    <>
      <main>
        <HeroSection />
        <GameList />
      </main>
      <Footer />
    </>
  );
}
