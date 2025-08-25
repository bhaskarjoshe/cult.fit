import { useEffect, useState } from "react";
import { getPassInfo } from "../api/passes";
import type { Pass } from "../types/pass";
import PassBookingModal from "../components/PassBookingModal";

const PassesPricesContainer = ({ activePass }: { activePass: string }) => {
  const [pass, setPass] = useState<Pass | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [openPassBookingModal, setOpenPassBookingModal] =
    useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const passMap = {
    "cultfit-elite": 1,
    "cultfit-pro": 2,
    "cultfit-select": 3,
    "cultfit-bootcamp": 4,
  };

  useEffect(() => {
    const fetchPass = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPassInfo(
          passMap[activePass as keyof typeof passMap]
        );
        setPass(data);
      } catch {
        setError("Failed to load pass info.");
      } finally {
        setLoading(false);
      }
    };

    if (activePass) {
      fetchPass();
    }
  }, [activePass]);

  if (loading) {
    return (
      <div className="w-full p-6 text-center text-gray-400">
        Loading pass info...
      </div>
    );
  }

  if (error) {
    return <div className="w-full p-6 text-center text-red-400">{error}</div>;
  }

  if (!pass) {
    return (
      <div className="w-full p-6 text-center text-gray-400">No pass found.</div>
    );
  }

  // Prices list with type narrowing to ensure price is a number
  const prices = (
    [
      { label: "24 MONTHS", price: pass.price_24_month },
      { label: "12 MONTHS", price: pass.price_12_month },
      { label: "6 MONTHS", price: pass.price_6_month },
      { label: "3 MONTHS", price: pass.price_3_month },
      { label: "1 MONTH", price: pass.price_1_month },
    ] as { label: string; price: number | undefined }[]
  ).filter((p): p is { label: string; price: number } => typeof p.price === "number");

  return (
    <div className="w-full flex flex-col bg-gray-900 p-10 items-center gap-10">
      {/* Header */}
      <div className="flex flex-col gap-2 text-center">
        <p className="text-3xl md:text-4xl font-bold text-white">
          Choose your {pass.name}
        </p>
        <p className="text-gray-400 text-lg">
          Flexible plans to suit your fitness needs
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="flex flex-wrap justify-center gap-6 w-full cursor-pointer">
        {prices.map((p, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center bg-gray-800 text-white p-6 rounded-lg w-40 sm:w-48 md:w-52 shadow-md border border-gray-700 hover:border-white transition"
            onClick={() => {
              setSelectedPlan(p);
              setOpenPassBookingModal(true);
            }}
          >
            <p className="text-md font-semibold">{p.label}</p>
            <p className="text-lg md:text-xl font-bold mt-2">
              ₹{(p.price / 12).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/MO*
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {openPassBookingModal && (
        <PassBookingModal
          onClose={() => setOpenPassBookingModal(false)}
          plans={prices}
          defaultPlan={selectedPlan}
          passID={passMap[activePass as keyof typeof passMap]}
        />
      )}
    </div>
  );
};

export default PassesPricesContainer;
