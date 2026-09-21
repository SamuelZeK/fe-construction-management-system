import "./Register.css";
import logo from "../../assets/yellow-hat.png";
import { useState, useEffect } from "react";
import useStoreContext from "../../hooks/useStoreContext";

function Register({ role }) {
  const backendAPI = import.meta.env.VITE_BACKEND_API;
  const [sentLinkTo, setSentLinkTo] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    role: "crew",
  });
  const { sendVerification } = useStoreContext();

  const onChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const response = await sendVerification(data);
    if (response.success) {
      setSentLinkTo(response.message);
      setError("");
    } else {
      setError(response.message);
    }
  };

  useEffect(() => {
    if (sentLinkTo) {
      setTimeout(function () {
        setSentLinkTo("");
      }, 5000);
    }
  }, [sentLinkTo]);

  return (
    <div id="register">
      <h1>
        <img src={logo} />
        <span>Constr Mgmt</span>
      </h1>
      <h2>Add User</h2>
      <form onSubmit={onSubmit} className="register-fields">
        <div className="register-field">
          <label htmlFor="email">Email:</label>
          <br />
          <input
            type="email"
            id="email"
            name="email"
            onChange={onChange}
            required
          />
        </div>
        <div className="register-field">
          <label htmlFor="firstName">First Name:</label>
          <br />
          <input
            type="text"
            id="firstName"
            name="firstName"
            onChange={onChange}
            required
          />
        </div>
        <div className="register-field">
          <label htmlFor="lastName">Last Name:</label>
          <br />
          <input
            type="text"
            id="lastName"
            name="lastName"
            onChange={onChange}
            required
          />
        </div>
        <div className="register-field">
          <label htmlFor="role">Role:</label>
          <br />
          <select id="role" name="role" onChange={onChange}>
            <option value="crew">Crew</option>
            <option value="contractor">Contractor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        {/* <div className="register-field"> */}
        <input type="submit" value="Register" />
        {/* </div> */}
        <div className={`feedback ${error && "error"}`}>
          {sentLinkTo ? `Sent verification link to ${sentLinkTo}` : error}
        </div>
      </form>
    </div>
  );
}
export default Register;
