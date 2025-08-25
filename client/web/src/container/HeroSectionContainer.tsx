import { FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import PassesSuggestionContainer from "./PassesSuggestionContainer";

const HeroSectionContainer = () => {
  const navigate = useNavigate();
  const passesRef = useRef<HTMLDivElement>(null);
  const scrollToPasses = () => {
    if (passesRef.current) {
      passesRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  return (
    <>
      <div
        className="h-[95vh] flex items-center justify-center bg-cover bg-center flex-col"
        style={{
          backgroundImage: "url('/src/assets/gym.jpg')",
        }}
      >
        <img
          src="https://cdn-images.cure.fit/www-curefit-com/image/upload/w_500,q_auto:good,f_auto,dpr_1,fl_progressive/image/test/we-are-cult-logo/text-only-v2.png"
          alt="Cult Fit"
          className="w-64 md:w-120 mt-20"
        />

        <p className="text-white text-xl md:text-2xl text-center my-14 w-[30%]">
          A fitness movement that is worth breaking sweat for.
        </p>

        <button
          className=" bg-white px-6 py-2 rounded-md  cursor-pointer transition"
          onClick={() => navigate("/store/cultfit-elite")}
        >
          <span className="text-pink-600 hover:text-pink-700">
            EXPLORE CULTPASS
          </span>
        </button>

        <FaChevronDown
          className="text-white text-2xl m-2 cursor-pointer"
          onClick={scrollToPasses}
        />
      </div>
        <div ref={passesRef}>
          <PassesSuggestionContainer />
        </div>
    </>
  );
};

export default HeroSectionContainer;
