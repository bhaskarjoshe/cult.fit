import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PassesNavBar from "../components/PassesNavBar";
import PassesContainer from "../container/PassesContainer";
import PassesPricesContainer from "../container/PassesPricesContainer";

const StorePage = ({activePass}: {activePass: string}) => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-900 text-white">
      {/* Navbar */}
      <Navbar />

      <PassesNavBar activePass={activePass}/>
      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
      <PassesContainer activePass={activePass}/>
      </main>
      <PassesPricesContainer activePass={activePass}/>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default StorePage;
