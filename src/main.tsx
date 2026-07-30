import "@/styles/global.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/home";
import News from "@/pages/News";
import Volunteer from "@/pages/Volunteer";
import Events from "@/pages/Event";
import About from "@/pages/About";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/news" element={<News />} />
      <Route path="/volunteer" element={<Volunteer />} />
      <Route path="/events" element={<Events />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </BrowserRouter>
);