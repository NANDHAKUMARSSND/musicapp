import { createContext, useContext, useEffect, useState } from "react";
import { __DB } from "../backend/FirebaseConfig";
import { doc, onSnapshot } from "firebase/firestore";
import { AuthContextAPI } from "./AuthContext";

export let UserContextAPI = createContext();

let UserProvider = (props) => {
  let { authUser } = useContext(AuthContextAPI);
  let [isLoading,setIsLoading]=useState(true)
  let [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    let fetchProfile = () => {
      let user_collection = doc(__DB, "user_profile", authUser?.uid);
      onSnapshot(user_collection, (data) => {
        // console.log(data.data());
        setUserProfile(data.data())
      });
    };
if(authUser){
    fetchProfile();
}
setIsLoading(false)
  }, [authUser]);

  return <UserContextAPI.Provider value={{userProfile}}>{props.children}</UserContextAPI.Provider>;
};

export default UserProvider;
