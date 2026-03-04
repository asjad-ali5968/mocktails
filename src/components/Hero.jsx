import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import React, { useRef } from "react";

export default function Hero() {
  const videoRef = useRef();
  useGSAP(() => {
    const wordSplit = SplitText.create(".title", { type: "chars" });
    const lineSplit = SplitText.create(".subtitle", { type: "lines" });

    gsap.from(wordSplit.chars, {
      yPercent: 80,
      duration: 1.2,
      ease: "bounce.out",
      stagger: 0.06,
    });

    gsap.from(lineSplit.lines, {
      yPercent: 100,
      delay: 1,
      duration: 1.8,
      opacity: 0,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".left-leaf", { y: 200 }, 0)
      .to(".right-leaf", { y: -200 }, 0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        scrub: true,

        pin: true,
        start: "center 50%",
        end: "bottom top ",
      },
    });
    tl.set("video", { scale: 1.6 });
    videoRef.current.onloadedmetadata = () => {
      tl.to(videoRef.current, {
        currentTime: videoRef.current.duration,
        scale: 1,
      });
    };
  }, []);
  return (
    <>
      <section className="noisy" id="hero">
        <h1 className="title">Mojito</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="leeeee"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="leeeee"
          className="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className="hidden lg:block">
              <p>Cool , Crisp , Classsic</p>
              <p className="subtitle">
                sip the spirit <br /> of summer
              </p>
            </div>
            <div className="view-cocktails">
              <p className="subtitle hidden lg:block">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <a href="#cocktails" className="hidden lg:block">
                View cocktails
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="video absolute inset-0">
        <video
          src="/videos/output.mp4"
          muted
          preload="auto"
          playsInline
          ref={videoRef}
          className="w-full h-full absolute bottom-0 left-0"
        />
      </div>
    </>
  );
}
