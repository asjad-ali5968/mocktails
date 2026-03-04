import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";

import Mocktail from "./pages/Mocktail";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    <div className="bg-black min-h-screen w-full">
      <Router>
        <Routes>
          {/* <Route path="/gsapto" element={<GsapTo />} />
          <Route path="/gsapfrom" element={<GsapFrom />} />
          <Route path="/gsapfromto" element={<GsapFromTo />} />
          <Route path="/gsaptimeline" element={<GsapTimeline />} />
          <Route path="/gsapstagger" element={<GsapStagger />} />
          <Route path="/gsapscrolltrigger" element={<GsapScrollTrigger />} />
          <Route path="/gsaptext" element={<GsapText />} />
          <Route path="/" element={<Home />} /> */}
          <Route path="/" index element={<Mocktail />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
