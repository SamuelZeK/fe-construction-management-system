import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import DefaultApp from "./pages/DefaultApp/DefaultApp.jsx";
import Register from "./pages/Register/Register.jsx";
import Login from "./pages/Login/Login.jsx";
import Map2 from "./pages/Map2.jsx";
import Map from "./pages/Map.jsx";
import Map3 from "./pages/Map3.jsx";
const App = () => {
  let def = <DefaultApp hi="hi">Hello</DefaultApp>;
  // console.log(def);
  return (
    // <div className="app">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/def" element={def} />
      <Route path="/login" element={<Login />} />
      {/* <Route path="/map2" element={<Map2 />} /> */}
      {/* <Route path="/map" element={<Map />} /> */}
      {/* <Route path="/map3" element={<Map3 />} /> */}
      {/* <Route path="/" element={<App />} /> */}
    </Routes>
    // </div>
  );
};

export default App;
