import React, { useRef, useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const Layout = ({ user, onLogout }) => {
  const mainRef = useRef(null);
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const main = mainRef.current;

    const handleScroll = () => {
      if (!main) return;
      const { scrollTop, scrollHeight, clientHeight } = main;
      setShowFooter(scrollTop + clientHeight >= scrollHeight - 10);
    };

    if (main) {
      main.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => {
      if (main) main.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="flex flex-col h-screen bg-white text-gray-900">
      <Navbar user={user} onLogout={onLogout} />

      <main
        ref={mainRef}
        className="flex-1 overflow-y-auto transition-all duration-300 ease-in-out p-12"
      >
        <Outlet />
      </main>

      {/* Optionally show footer */}
      {showFooter && (
        <footer className="fixed bottom-0 left-0 right-0 bg-blue-100 p-4 text-center">
          Student Portal @2025
        </footer>
      )}
    </div>
  );
};

export default Layout;
