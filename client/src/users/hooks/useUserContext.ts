import { useContext } from "react";
import { UserContext } from "../context/UserContextProvider";

export const useUserContext = () => useContext(UserContext);
