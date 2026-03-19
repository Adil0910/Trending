import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Landing from "./Landing";
import Cursor from "./Cursor";
import SocialIcons from "./SocialIcons";
import setSplitText from "./utils/splitText";

// 🔥 Lazy only heavy components
const About = lazy(() => import("./About"));
const Career = lazy(() => import("./Career"));
const Contact = lazy(() => import("./Contact"));
const WhatIDo = lazy(() => import("./WhatIDo"));
const Work = lazy(() => import("./Work"));
const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState(
    window.innerWidth > 1024
  );

  useEffect(() => {
    let resizeTimeout: any;

    const resizeHandler = () => {
      // 🧠 debounce resize (important)
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setIsDesktopView(window.innerWidth > 1024);
        setSplitText();
      }, 200);
    };

    window.addEventListener("resize", resizeHandler);
    resizeHandler();

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div className="container-main">
      {/* ✅ Above the fold (NO lazy) */}
      <Cursor />
      <Navbar />
      <SocialIcons />

      {isDesktopView && children}

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>

            {/* 🔥 Lazy loaded sections */}
            <Suspense fallback={<div>Loading section...</div>}>
              <About />
              <WhatIDo />
              <Career />
              <Work />
              {isDesktopView && <TechStack />}
              <Contact />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;