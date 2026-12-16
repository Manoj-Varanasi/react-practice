import { useState, useEffect } from "react";
const UserProfile = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [fetchCount, setFetchCount] = useState(0);
  const [userData, setUserData] = useState({});
  useEffect(() => {
    const fetchu = async () => {
      const fetchedData = await fetch("https://randomuser.me/api/");
      const data = await fetchedData.json();
      setUserData({
        name: data.results[0].name.first + " " + data.results[0].name.last,
        email: data.results[0].email,
      });
      setIsLoading(false);
    };
    fetchu();
  }, [fetchCount]);
  return isLoading ? (
    <h1>Uccha aapuko</h1>
  ) : (
    <>
      <h3>name: {userData.name}</h3>
      <h4>email: {userData.email}</h4>
      <button
        onClick={() => {
          setIsLoading(true);
          setFetchCount((prev) => prev + 1);
        }}
      >
        Next Bitch
      </button>
    </>
  );
};
export default UserProfile;
