import { passLogo } from "../ui/logo";

interface ActivePacksCardProps {
  pack: {
    id: number;
    pass_id: number;
    city: string;
    start_date: string; // ISO string
    amount: number;
    selected_plan: string;
    created_at: string; // ISO string
    updated_at: string;
  };
}

const ActivePacksCard = ({ pack }: ActivePacksCardProps) => {
  const passMap: Record<number, string> = {
    1: "cultfit-elite",
    2: "cultfit-pro",
    3: "cultfit-select",
    4: "cultfit-bootcamp",
  };

  // Format to YYYY-MM-DD only
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    return dateStr.split("T")[0]; // keep only date part
  };

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-4 flex items-center gap-3">
        <span className="text-white text-lg font-bold">cultpass</span>
        {passMap[pack.pass_id] === "cultfit-bootcamp" ? (
          <span className="text-2xl font-extrabold tracking-wide text-yellow-400">
            BOOTCAMP
          </span>
        ) : (
          <img
            src={passLogo[passMap[pack.pass_id] as keyof typeof passLogo]}
            alt={passMap[pack.pass_id]}
            className="h-8"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-gray-900">
          {pack.selected_plan}
        </h2>

        <div className="space-y-1 text-gray-700">
          <p>
            <span className="font-medium">City:</span> {pack.city}
          </p>
          <p>
            <span className="font-medium">Amount:</span> ₹
            {pack.amount.toLocaleString()}
          </p>
          <p>
            <span className="font-medium">Start Date:</span>{" "}
            {formatDate(pack.start_date)}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-medium">Booked on:</span>{" "}
            {formatDate(pack.created_at)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActivePacksCard;
