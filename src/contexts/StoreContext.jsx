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
  const authHeader = (tok) => ({ Authorization: `Bearer ${tok}` });

  async function getProjects(params) {
    console.log("getProjects called");
    let response;
    try {
      const rawResponse = await axios.get(`${baseUrl}/projects`, {
        params,
        headers: authHeader(token),
      });
      response = rawResponse.data;
      response = { success: true, ...response };
      console.log("rawResponse", rawResponse);
    } catch (error) {
      response = { success: false, message: "Error fetching project/s" };
    }
    return response;
  }

  // async function getContractors({
  //   contractorName,
  //   contractorEmail,
  //   projectName,
  // }) {
  //   let response;
  //   try {
  //     const rawResponse = await axios.get(`${baseUrl}/contractors`, {
  //       params: { contractorName, contractorEmail, projectName },
  //       headers: authHeader(token),
  //     });
  //     response = { success: true, ...rawResponse };
  //   } catch (error) {
  //     response = { success: false, message: "Error fetching contractor/s" };
  //   }
  //   return response;
  // }

  // async function getCrews({
  //   crewName,
  //   crewEmail,
  //   contractorName,
  //   contractorEmail,
  //   projectName,
  // }) {
  //   try {
  //     const response = axios.get(`${baseUrl}/crews`, {
  //       params: {
  //         crewName,
  //         crewEmail,
  //         contractorName,
  //         contractorEmail,
  //         projectName,
  //       },
  //       headers: authHeader(token),
  //     });
  //     response = { success: true, ...response };
  //   } catch (error) {
  //     response = { success: false, message: "Error fetching crew/s" };
  //   }
  //   return response;
  // }

  async function login(user) {
    let response;
    try {
      response = (
        await axios.post(`${baseUrl}/login`, {
          ...user,
        })
      ).data;
      if (response.success) {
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
      }
    } catch (error) {
      console.log(response);
      response = {
        success: false,
        message: "Network error",
        error,
      };
    }
    return response;
  }

  function signOut() {
    setFirstName(null);
    setLastName(null);
    setEmail(null);
    setRole(null);
    setToken(null);
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    localStorage.removeItem("token");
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

  async function getNewUsers() {
    let response;
    try {
      const rawResponse = await axios.get(`${baseUrl}/newUsers`, {
        headers: authHeader(token),
      });
      response = { success: true, ...rawResponse.data };
    } catch {
      response = { success: false, message: "Network Error" };
    }
    return response;
  }

  async function getCrews(params) {
    let response;
    let rawResponse;
    try {
      rawResponse = await axios.get(`${baseUrl}/crews`, {
        headers: authHeader(token),
        params,
      });
      response = rawResponse.data;
    } catch {
      response = { success: false, message: "Network error" };
    }
    return response;
  }

  async function getContractors(params) {
    let response;
    try {
      let rawResponse = await axios.get(`${baseUrl}/contractors`, {
        headers: authHeader(token),
        params,
      });
      console.log("raw response", rawResponse);
      response = rawResponse.data;
    } catch (e) {
      console.log(e);
      response = { success: false, message: "Network error" };
    }
    console.log("contractors response", response);
    return response;
  }

  async function getAdmins(params) {
    try {
      response = (
        await axios.get(`${baseUrl}/admins`, {
          headers: authHeader(token),
          params,
        })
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
    signOut,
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
