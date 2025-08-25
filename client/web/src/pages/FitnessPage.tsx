import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { NearbyCenters } from "../container/NearbyCenters";
import HeroSectionContainer from "../container/HeroSectionContainer";

const FitnessPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-900 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <HeroSectionContainer />
      <main className="bg-gray-300 flex-1">
        <div className="container mx-auto px-4 py-8">
          <NearbyCenters />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FitnessPage;
