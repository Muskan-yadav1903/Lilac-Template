import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import BlogPostOne from "./pages/BlogPostOne";
import BlogPostTwo from "./pages/BlogPostTwo";
import BlogPostThree from "./pages/BlogPostThree";
import BlogPostFour from "./pages/BlogPostFour";
import UnlockScreen from "./pages/UnlockScreen";

import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* FIRST PAGE */}
      <Route path="/" element={<UnlockScreen />} />

      {/* MAIN SITE */}
      <Route path="/home" element={<App />} />

      {/* OTHER PAGES */}
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/blog1" element={<BlogPostOne />} />
      <Route path="/blog2" element={<BlogPostTwo />} />
      <Route path="/blog3" element={<BlogPostThree />} />
      <Route path="/blog4" element={<BlogPostFour />} />
    </Routes>
  </BrowserRouter>
);
