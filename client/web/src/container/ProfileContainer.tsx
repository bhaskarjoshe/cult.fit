import type { User } from "../types/user";

interface ProfileContainerProps {
  user: User;
}

export const ProfileContainer = ({user}: ProfileContainerProps) => {
  console.log(user)
  return (
    <div>
        <h1 className="text-2xl font-semibold mb-6 text-center md:text-left">
            Profile
          </h1>

          <div className="bg-white shadow rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-500">Name</label>
              <p className="font-medium">{user.name}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Gender</label>
              <p className="text-gray-700">{user.gender}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Email</label>
              <p className="text-gray-700">{user.email}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">
                Phone Number
              </label>
              <p className="text-gray-700">{user.phone || "+91-9876567483"}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Age</label>
              <p className="text-gray-700">{user.age || "N/A"}</p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Height</label>
              <p className="text-gray-700">
                {user?.height ? `${user.height} cm` : "N/A"}
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Weight</label>
              <p className="text-gray-700">
                {user?.weight ? `${user.weight} kg` : "N/A"}
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-500">Goal</label>
              <p className="text-gray-700">{user?.goal || "N/A"}</p>
            </div>
          </div>
    </div>
  )
}