"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { fetchMenuData } from "@/lib/fetchHeaderData";

interface MenuItem {
  id: number;
  title: string;
  href: string;
  target: string;
  status: string;
}

export default function Header() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isFixed, setIsFixed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const loadMenu = async () => {
      try {
        const data = await fetchMenuData(
          {},
          "5ec87173-b18d-41b2-a459-637972ae8b9f",
        );
        if (data.success && data.menu?.items) {
          setMenuItems(data.menu.items);
        }
      } catch (error) {
        console.error("Failed to load menu:", error);
      }
    };
    loadMenu();
  }, []);

  const scrollToSection = (title: string, href: string) => {
    if (href && href !== "#") {
      window.location.href = href;
      return;
    }
    if (title === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(title);
      if (element) {
        const offset = 80;
        const top =
          element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header id="Home" className={isFixed ? "fixed" : ""}>
      <div className="Nav">
        <a className="Nav-Logo" onClick={() => scrollToSection("Home", "#")}>
          <Image
            src="/assets/logo.jpeg"
            alt="OGV Energy Logo"
            width={200}
            height={47}
            priority
          />
        </a>
        <div id="topmanu">
          <ul className="Nav-Menu">
            {menuItems.map((item) => (
              <li key={item.id}>
                <a
                  onClick={() => scrollToSection(item.title, item.href)}
                  target={item.target}>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`Side-Nav-Container ${isMobileMenuOpen ? "Nav-Open" : ""}`}>
        <div className="Side-Nav">
          <button
            className="Side-Nav-Btn"
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}>
            <Image
              className="Side-Nav-Open-Btn"
              src="/assets/sideber.jpeg"
              alt="Menu"
              width={39}
              height={39}
            />
            <h3 className="Side-Nav-Menu-Text"></h3>
            <a
              className="Side-Nav-Logo"
              onClick={() => scrollToSection("Home", "#")}>
              <Image
                src="/assets/logo.jpeg"
                alt="OGV Energy Logo"
                width={200}
                height={27}
              />
            </a>
          </button>
        </div>

        <div className="Side-Nav-Links-Container">
          <Image
            className="Side-Nav-Close-Btn"
            src="/assets/colse.jpeg"
            alt="Close"
            width={45}
            height={45}
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div id="sideMenu">
            <ul className="navLinks">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <a
                    onClick={() => scrollToSection(item.title, item.href)}
                    target={item.target}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Overlay */}
        <div
          className="Side-Nav-Overlay"
          onClick={() => setIsMobileMenuOpen(false)}></div>
      </div>
    </header>
  );
}
