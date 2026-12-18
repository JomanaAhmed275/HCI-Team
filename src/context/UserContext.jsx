
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("campus-flow-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("campus-flow-user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("campus-flow-user");
    }
  }, [currentUser]);

  const loginUser = (user) => setCurrentUser(user);
  const updateCurrentUser = (user) => setCurrentUser(user);

  return (
    <UserContext.Provider
      value={{ currentUser, loginUser, updateCurrentUser }}
    >
      {children}
    </UserContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUser() {
  return useContext(UserContext);
}
