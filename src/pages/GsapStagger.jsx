import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

export default function GsapStagger() {
  const scrollRef = useRef();

  useGSAP(() => {
    const boxes = gsap.utils.toArray(scrollRef.current.children);
    boxes.forEach((box) => {
      gsap.to(box, {
        opacity: 0,
        scale: 0.7,
        scrollTrigger: {
          trigger: box,
          start: "top 15%",
          end: "bottom 15%",

          scrub: true,
        },
      });
    });
  }, []);

  return (
    <div
      ref={scrollRef}
      className="text-white w-full flex items-center flex-col py-[15vh] bg-black"
    >
      <div className="w-72 h-[450px] card1 sticky top-[15vh] bg-amber-900 p-10 pt-12 rounded-[16px] mb-2">
        <div className="flex justify-center flex-col items-center">
          <img
            src="/public/scroll-trigger-image/1.png"
            alt=""
            style={{ width: "120px", height: "120px" }}
          />
          <p className="flex flex-col items-center text-[40px]  tracking-tighter font-thin uppercase leading-10 mt-6">
            the{" "}
            <span className="text-[40px] font-bold uppercase tracking-tighter">
              Algorithum
            </span>
          </p>
          <p className="text-center mt-7 w-full text-[10px]">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus
            voluptas minus dolor exercitationem pr
          </p>
        </div>
      </div>

      <div className="w-72 h-[450px] sticky top-[15vh] bg-amber-800 p-10 pt-12 rounded-[16px] mb-2">
        <div className="flex justify-center flex-col items-center">
          <img
            src="/public/scroll-trigger-image/2.png"
            alt=""
            style={{ width: "120px", height: "120px" }}
          />
          <p className="flex flex-col items-center text-[40px]  tracking-tighter font-thin uppercase leading-10 mt-6">
            the{" "}
            <span className="text-[40px] font-bold uppercase tracking-tighter">
              Dsa
            </span>
          </p>
          <p className="text-center mt-7 w-full text-[10px]">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus
            voluptas minus dolor exercitationem pr
          </p>
        </div>
      </div>

      <div className="w-72 h-[450px] sticky top-[15vh] bg-amber-700 p-10 pt-12 rounded-[16px] mb-2">
        <div className="flex justify-center flex-col items-center">
          <img
            src="/public/scroll-trigger-image/3.png"
            alt=""
            style={{ width: "120px", height: "120px" }}
          />
          <p className="flex flex-col items-center text-[40px]  tracking-tighter font-thin uppercase leading-10 mt-6">
            the{" "}
            <span className="text-[40px] font-bold uppercase tracking-tighter">
              javascript
            </span>
          </p>
          <p className="text-center mt-7 w-full text-[10px]">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus
            voluptas minus dolor exercitationem pr
          </p>
        </div>
      </div>
    </div>
  );
}
