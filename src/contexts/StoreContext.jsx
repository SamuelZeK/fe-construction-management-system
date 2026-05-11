import axios from "axios";
import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext(null);

function StoreContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const url = import.meta.env.VITE_BACKEND_API;

  async function getProjects({ cName, cEmail, pName }) {
    try {
      const response = axios.get(`${url}/projects`, {
        parms: { cName, cEmail, pName },
        headers: { Authorization: `Bearer ${token}` },
      });
      return response;
    } catch {
      console.log("Error fetching project/s");
    }
  }
  async function getContractors({ cName, cEmail }) {
    try {
      const response = axios.get(`${url}/contractors`, {
        params: { cName, cEmail, pName },
        headers: { Authorization: `Bearer ${token}` },
      });
      return response;
    } catch {
      console.log("Error fetching contractor/s");
    }
  }
  async function getCrews({ crName, crEmail }) {
    try {
      const response = axios.get(`${url}/crews`, {
        params: { crName, crEmail },
        headers: { Authorization: `Bearer ${token}` },
      });
      return response;
    } catch {
      console.log("Error fetching crew/s");
    }
  }

  async function doLogIn({ email, password }) {
    axios.post(`${url}/`);
  }
  //   async function createProject
  const contextValue = { token, user };
  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
}
