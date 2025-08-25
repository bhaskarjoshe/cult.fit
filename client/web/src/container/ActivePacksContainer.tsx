import { useEffect, useState } from "react";
import { getCurrentUserPasses } from "../api/passes";
import ActivePackCard from "../components/ActivePackCard";

export const ActivePacksContainer = () => {
  const [passes, setPasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPasses = async () => {
      try {
        const data = await getCurrentUserPasses();
        setPasses(data);
      } catch (err) {
        console.error("Error loading passes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPasses();
  }, []);


  if (loading) return <p>Loading bookings...</p>;

  console.log(passes);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">My Active Packs</h1>
      {passes.length === 0 ? (
        <p>No active packs yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {passes.map((pass) => (
            <ActivePackCard
              key={pass.id}
              pack={pass}
            />
          ))}
        </div>
      )}
    </div>
  );
};
