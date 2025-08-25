import React from "react";

interface CenterCardProps {
  name: string;
  address: string;
  city: string;
  imageUrl?: string;
  onTryFree?: () => void;
}

const fallbackImages = [
  "https://cdn-images.cure.fit/www-curefit-com/image/upload/w_1100,q_auto:good,f_auto,dpr_1,fl_progressive//image/gymfit/centers/prod/CENTER282/c7dca22f-6ee1-4559-b4bf-d89ef280fe969.jpg",
  "https://cdn-images.cure.fit/www-curefit-com/image/upload/w_1100,q_auto:good,f_auto,dpr_1,fl_progressive//image/gymfit/centers/prod/CENTER282/7a1fe63d-3964-4853-9bb6-9279c946fe0d7.jpg",
  "https://cdn-images.cure.fit/www-curefit-com/image/upload/w_1100,q_auto:good,f_auto,dpr_1,fl_progressive//image/gymfit/centers/prod/CENTER282/2a4e1a7a-3783-47ba-80ea-bf0f51d8eec514.jpg",
];

const getRandomImage = () =>
  fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

const CenterCard: React.FC<CenterCardProps> = ({
  name,
  address,
  city,
  imageUrl,
  onTryFree,
}) => {
  const img = imageUrl || getRandomImage();

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden m-10 w-full h-[500px] flex flex-col">
      {/* Image */}
      <div className="relative w-full h-[70%]">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-2">        
          <h3 className="text-white text-2xl font-semibold">{name}</h3>
          <button
            onClick={onTryFree}
            className="bg-gray-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-600 transition cursor-pointer"
          >
            TRY FOR FREE
          </button>
        </div>
        
        <p className="text-gray-400 text-sm mb-4">
          {address} • {city}
        </p>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Bottom Row */}
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-xs">
            Unlimited access starting at ₹585/mo*
          </p>
        </div>
      </div>
    </div>
  );
};

export default CenterCard;