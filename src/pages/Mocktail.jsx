import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Cocktails from "../components/Cocktails";
import Art from "../components/Art";
import Menu from "../components/Menu";
import React from "react";

export default function Mocktail() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <Menu />
      <Art />
    </main>
  );
}
