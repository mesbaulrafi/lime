import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import RootLayouts from "./components/layouts/RootLayouts";
import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Advertise from "./components/pages/Advertise";
import Help from "./components/pages/Help";
import Error from "./components/pages/Error";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayouts />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/advertise" element={<Advertise />} />
          <Route path="/help" element={<Help />} />
          <Route path="/why-lime" element={<Navigate to="/#why-lime" replace />} />
          <Route path="/vehicles" element={<Navigate to="/#vehicles" replace />} />
          <Route path="/download" element={<Navigate to="/#download" replace />} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
