import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Introduction from "./pages/Introduction";
import Vlogs from "./pages/Vlogs";
import Contact from "./pages/Contact";
import { motion, AnimatePresence } from "motion/react";
import React from "react";

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function AppContent() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/introduction";

  return (
    <div className="min-h-screen flex flex-col">
      {!hideNavbar && <Navbar />}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/introduction" element={<PageWrapper><Introduction /></PageWrapper>} />
            <Route path="/press" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/speaking" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/consulting" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            {/* Adding vlogs to routes even if not in main nav items yet */}
            <Route path="/vlogs" element={<PageWrapper><Vlogs /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
