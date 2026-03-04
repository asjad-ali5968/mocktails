import React from "react";
import { navLinks } from "../utils/constant";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Navbar() {
  useGSAP(() => {
    const naver = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
        scrub: true,
      },
    });
    naver.fromTo(
      "nav",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backdropFilter: "blur(3px)",
        duration: 1,
        ease: "power1.out",
      },
    );
  }, []);
  return (
    <nav>
      <div>
        <a href="#" className="gap-5 flex-center">
          <img src={"/images/logo.png"} alt="logo" />
          <p>Valvet Pour</p>
        </a>
        <ul>
          {navLinks.map((link) => {
            return (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
