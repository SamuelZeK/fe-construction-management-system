import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import DefaultApp from "./pages/DefaultApp/DefaultApp.jsx";
import Register from "./pages/Register/Register.jsx";
import Login from "./pages/Login/Login.jsx";
import Map2 from "./pages/Map2.jsx";
import Map from "./pages/Map.jsx";
import Map3 from "./pages/Map3.jsx";
import AllowedTo from "./components/AllowedTo.jsx";
import Crews from "./pages/Crews/Crews.jsx";
import Contractors from "./pages/Contractors/Contractors.jsx";
import Admins from "./pages/Admins/Admins.jsx";
import Photo from "./pages/Photo/Photo.jsx";
import DeliveryRoutes from "./pages/DeliveryRoutes/DeliveryRoutes.jsx";
import useRoutesWithPermissions from "./hooks/useRoutesWithPermissions.jsx";
// import Contractors from "./pages/Projects/Projects.jsx";
// import Contractors from "./pages/Admins/Admins.jsx";
const App = () => {
  let def = <DefaultApp hi="hi">Hello</DefaultApp>;
  // console.log(def);
  const elements = useRoutesWithPermissions([
    {
      path: "/",
      element: <Home />,
      no: "/login",
    },
    {
      path: "/photo",
      element: <Photo />,
      no: "/login",
    },
    {
      path: "/deliveryRoutes",
      element: <DeliveryRoutes />,
      no: "/login",
    },
    {
      path: "/def",
      element: "def",
      no: "/login",
    },
    {
      path: "/createUser",
      element: <Register />,
      no: "/login",
    },
    { path: "/login", element: <Login /> },
    {
      path: "/crews",
      element: <Crews />,
      no: "/",
    },
    {
      path: "/contractors",
      element: <Contractors />,
      no: "/",
    },
    {
      path: "/admins",
      element: <Admins />,
      no: "/",
    },
  ]);

  return elements;
  // <div className="app">
  // <Routes>
  //   <Route
  //     path="/"
  //     element={
  //       <AllowedTo resource="platform" action="access" no="/login">
  //         <Home />
  //       </AllowedTo>
  //     }
  //   />

  //   <Route
  //     path="/photo"
  //     element={
  //       <AllowedTo resource="platform" action="access" no="/login">
  //         <Photo />
  //       </AllowedTo>
  //     }
  //   />

  //   <Route
  //     path="/deliveryRoutes"
  //     element={
  //       <AllowedTo resource="platform" action="access" no="/login">
  //         <DeliveryRoutes />
  //       </AllowedTo>
  //     }
  //   />

  //   <Route
  //     path="/def"
  //     element={
  //       <AllowedTo resource="platform" action="access" no="/login">
  //         def
  //       </AllowedTo>
  //     }
  //   />
  //   <Route
  //     path="/login"
  //     element={
  //       <AllowedTo>
  //         <Login />
  //       </AllowedTo>
  //     }
  //   />

  //   <Route
  //     path="/createUser"
  //     element={
  //       <AllowedTo resource="platform" action="access" no="/login">
  //         <Register />
  //       </AllowedTo>
  //     }
  //   />

  //   <Route
  //     path="/crews"
  //     element={
  //       <AllowedTo resource="crews" action="view" no="/login">
  //         <Crews />
  //       </AllowedTo>
  //     }
  //   />
  //   <Route
  //     path="/contractors"
  //     element={
  //       <AllowedTo resource="contractors" action="view" no="/login">
  //         <Contractors />
  //       </AllowedTo>
  //     }
  //   />
  //   {/* <Route
  //     path="/admins"
  //     element={
  //       <AllowedTo resource="contractors" action="view" no="/login">
  //         <Contractors />
  //       </AllowedTo>
  //     }
  //   /> */}
  //   {/* <Route
  //     path="/contractors"
  //     element={
  //       <AllowedTo resource="contractors" action="view" no="/login">
  //         <Contractors />
  //       </AllowedTo>
  //     }
  //   /> */}
  //   {/* <Route path="/map2" element={<Map2 />} /> */}
  //   {/* <Route path="/map" element={<Map />} /> */}
  //   {/* <Route path="/map3" element={<Map3 />} /> */}
  //   {/* <Route path="/" element={<App />} /> */}
  // </Routes>
  // </div>
};

export default App;
