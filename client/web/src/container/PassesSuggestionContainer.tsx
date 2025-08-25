import cultpass from "../assets/cultpass.webp";
import elite from "../assets/cultpass-elite-partial.webp";
import select from "../assets/cultpass-select-partial.webp";
import pro from "../assets/cultpass-pro-partial.webp";
import { useNavigate } from "react-router-dom";

const PassesSuggestionContainer = () => {
  const navigate = useNavigate();
  const passes = [
    {
      title: "Elite",
      image: elite,
      desc: "Unlimited access to group classes, all gyms and at-home workouts.",
    },
    {
      title: "Pro",
      image: pro,
      desc: "Unlimited access to all pro gyms and at-home workouts.",
    },
    {
      title: "Select",
      image: select,
      desc: "Unlimited access to single center and at-home workouts.",
    },
  ];

  
  return (
    <div className="flex flex-wrap justify-center items-stretch gap-8 py-12">
      {passes.map((pass, i) => (
        <div
          key={i}
          className="flex flex-col items-center w-96 h-50 p-6 rounded-2xl
                     bg-white/10 backdrop-blur-md border border-white/20
                     shadow-lg text-center cursor-pointer"
                     onClick={() => navigate(`/store/cultfit-${pass.title.toLowerCase()}`)}
        >
          <img
            src={cultpass}
            alt="Cultpass"
            className="w-28 h-12 object-contain mb-2"
          />
          <img
            src={pass.image}
            alt={pass.title}
            className="w-32 h-16 object-contain mb-4"
          />
          <p className="text-white text-sm flex-grow">{pass.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default PassesSuggestionContainer;
