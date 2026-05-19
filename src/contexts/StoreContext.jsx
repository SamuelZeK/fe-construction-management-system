import axios from "axios";
import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext(null);

function StoreContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  // console.log("token from storecontextprovider", token);
  const [firstName, setFirstName] = useState(localStorage.getItem("firstName"));
  const [lastName, setLastName] = useState(localStorage.getItem("lastName"));
  const [email, setEmail] = useState(localStorage.getItem("email"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const baseUrl = import.meta.env.VITE_BACKEND_API;
  // console.log("baseUrl", baseUrl);
  // console.log("axios.defaults", axios.defaults);
  // console.log("axios.defaults.baseURL", axios.defaults.baseURL);
  const authHeader = (tok) => ({ Authorization: `Bearer ${tok}` });

  async function getProjects({ contractorName, contractorEmail, projectName }) {
    try {
      const response = axios.get(`${baseUrl}/projects`, {
        parms: { contractorName, contractorEmail, projectName },
        headers: authHeader(token),
      });
      response = { success: true, ...response };
    } catch (error) {
      response = { success: false, message: "Error fetching project/s" };
    }
    return response;
  }

  async function getContractors({
    contractorName,
    contractorEmail,
    projectName,
  }) {
    try {
      const response = axios.get(`${baseUrl}/contractors`, {
        params: { contractorName, contractorEmail, projectName },
        headers: authHeader(token),
      });
      response = { success: true, ...response };
    } catch (error) {
      response = { success: false, message: "Error fetching contractor/s" };
    }
    return response;
  }

  async function getCrews({
    crewName,
    crewEmail,
    contractorName,
    contractorEmail,
    projectName,
  }) {
    console.log("getCrews");
    try {
      const response = axios.get(`${baseUrl}/crews`, {
        params: {
          crewName,
          crewEmail,
          contractorName,
          contractorEmail,
          projectName,
        },
        headers: authHeader(token),
      });
      response = { success: true, ...response };
    } catch (error) {
      response = { success: false, message: "Error fetching crew/s" };
    }
    console.log("from getCrews", response);
    return response;
  }

  async function login(user) {
    let response;
    try {
      response = (
        await axios.post(`${baseUrl}/login`, {
          ...user,
        })
      ).data;
      // console.log(response);
      if (response.success) {
        // console.log("...and here");
        const { firstName, lastName, email, role } = response.user;
        setFirstName(firstName);
        setLastName(lastName);
        setEmail(email);
        setRole(role);

        setToken(response.token);
        localStorage.setItem("token", response.token);
        localStorage.setItem("firstName", firstName);
        localStorage.setItem("lastName", lastName);
        localStorage.setItem("email", email);
        localStorage.setItem("role", role);
        response.success = true;
        // console.log("from axios");
        // console.log(response);
        // console.log(response.success);
        // console.log("/from axios");
      }
    } catch (error) {
      response = {
        success: false,
        message: "Network error",
        error,
      };
    }
    // console.log("before return from login");
    return response;
  }

  async function sendVerification(user) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/sendVerification`, {
        ...user,
        headers: authHeader(token),
      });
    } catch (error) {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function createPassword(password) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/createPassword`, {
        ...password,
        headers: authHeader(token),
      });
    } catch (error) {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function verifyToken(urlToken) {
    let response;
    try {
      response = await axios.get(`${baseUrl}/verify`, {
        headers: authHeader(urlToken),
      });
    } catch (error) {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function activateUser(user) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/activate`, {
        ...user,
        headers: authHeader(token),
      });
    } catch (error) {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function inactivateUser(user) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/inactivate`, {
        ...user,
        headers: authHeader(token),
      });
    } catch (error) {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function createProject(project) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/createProject`, {
        project,
        headers: authHeaders(token),
      });
    } catch {
      response = { success: false, message: "Network Error" };
    }
    return response;
  }

  async function addUserToProject(user, project) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/addToProject`, {
        user,
        project,
        headers: authHeader(token),
      });
    } catch {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function removeUserFromProject(user, project) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/removeFromProject`, {
        user,
        project,
        headers: authHeader(token),
      });
    } catch {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function addInstruction(instruction, project) {
    let response;
    try {
      response = await axios.post(`${baseUrl}/addInstruction`, {
        instruction,
        headers: authHeader(token),
      });
    } catch {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function getCrews(params) {
    return [];
    let response;
    try {
      response = (
        await axios.get("/crews", { headers: authHeader(token), params })
      ).data;
    } catch {
      response = { success: false, message: "Network error" };
    }
  }

  async function getContractors(params) {
    try {
      response = (
        await axios.get("/contractors", { headers: authHeader(token), params })
      ).data;
    } catch {
      response = { success: false, message: "Network error" };
    }
  }

  async function getAdmins(params) {
    try {
      response = (
        await axios.get("/admins", { headers: authHeader(token), params })
      ).data;
    } catch {
      response = { success: false, message: "Network error" };
    }
  }

  const contextValue = {
    token,
    firstName,
    lastName,
    email,
    role,
    verifyToken,
    activateUser,
    createPassword,
    login,
    sendVerification,
    getContractors,
    getCrews,
    getProjects,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
}

export { StoreContextProvider, StoreContext };
