import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();

  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  const timeoutRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);

  // ✅ FIX 1: move logic to useEffect
  useEffect(() => {
    if (percent >= 100) {
      timeoutRef.current = setTimeout(() => {
        setLoaded(true);

        setTimeout(() => {
          setIsLoaded(true);
        }, 1000);
      }, 600);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [percent]);

  // ✅ FIX 2: dynamic import only once
  useEffect(() => {
    if (!isLoaded) return;

    let mounted = true;

    import("./utils/initialFX").then((module) => {
      if (!mounted) return;

      setClicked(true);

      setTimeout(() => {
        module.initialFX?.();
        setIsLoading(false);
      }, 900);
    });

    return () => {
      mounted = false;
    };
  }, [isLoaded]);

  // ✅ FIX 3: throttle mouse move using requestAnimationFrame
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      target.style.setProperty("--mouse-x", `${x}px`);
      target.style.setProperty("--mouse-y", `${y}px`);

      rafRef.current = null;
    });
  };

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          AE
        </a>

        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {Array.from({ length: 27 }).map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>

      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee pauseOnHover gradient={false} speed={40}>
            <span>MERN Stack Developer</span>
            <span>Software Engineer</span>
          </Marquee>
        </div>

        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover"></div>

          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>

            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
