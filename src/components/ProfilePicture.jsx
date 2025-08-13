import { useState } from "react";

const ProfilePicture = ({ user }) => {
  const [imgError, setImgError] = useState(false);

  if (!user) return null;

  if (user.photoURL && !imgError) {
    return (
      <img
        src={user.photoURL}
        alt={user.displayName || "User"}
        className="w-8 h-8 rounded-full"
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white font-semibold">
      {user.displayName ? user.displayName.charAt(0).toUpperCase() : "U"}
    </div>
  );
};

export default ProfilePicture;
