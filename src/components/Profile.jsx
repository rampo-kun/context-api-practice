import React, { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  return <>{user ? <h1>Welcome {user.name}</h1> : <h1>No User</h1>}</>;
};

export default Profile;
