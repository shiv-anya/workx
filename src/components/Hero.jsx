import { motion } from "motion/react";
import { FaArrowRight, FaChevronRight } from "react-icons/fa";
import Item1 from "../assets/hero/item-1.jpg";
import Item2 from "../assets/hero/item-2.jpg";
import Item3 from "../assets/hero/item-3.jpg";
import { useEffect } from "react";

const RevealText = ({ children, delay = 0 }) => {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

const container = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: {
    filter: "blur(10px)",
    opacity: 0,
    x: -50,
  },
  show: {
    filter: "blur(0px)",
    opacity: 1,
    x: 0,
  },
};

export default function Hero() {
  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.documentElement.style.setProperty(
              "--text-color",
              entry.target.classList.contains("orange") ? "#fff" : "#111"
            );
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }, []);

  return (
    <section className="h-full">
      <div className="h-screen bg-transparent fixed inset-0 font-inter">
        <nav className="px-12 py-8 flex justify-between items-center">
          <h1 className="uppercase font-semibold text-3xl tracking-tighter">
            work<span className="text-[#FF8833] font-bold">x</span>
          </h1>
          <ul className="flex gap-5 items-center capitalize text-sm font-semibold">
            <li className="text-slate-800 cursor-pointer">sign in</li>
            <li className="text-white px-4 py-2 bg-[#FF8833] rounded-full cursor-pointer">
              sign up
            </li>
          </ul>
        </nav>
        <div className="text-slate-900 text-9xl font-semibold flex flex-col items-center justify-center py-16">
          <motion.p
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            transition={{ duration: 0.5 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            className="text-sm uppercase font-semibold text-[#FF775C] mb-10"
          >
            built-in appartment services
          </motion.p>
          <div className="flex gap-5 fixed-text">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="mr-5">
                <RevealText delay={0.1}>All</RevealText>
              </p>
            </motion.p>
            <motion.div
              className="w-56 mr-5 flex items-center relative"
              id="items"
              variants={container}
              initial={"hidden"}
              animate={"show"}
            >
              <motion.img
                variants={item}
                src={Item1}
                className="size-24 rounded-4xl border-3 border-white absolute z-1"
              />
              <motion.img
                variants={item}
                src={Item2}
                className="size-24 rounded-4xl border-3 border-white absolute left-1/3 z-2"
              />
              <motion.img
                variants={item}
                src={Item3}
                className="size-24 rounded-4xl border-3 border-white absolute left-2/3 z-3"
              />
            </motion.div>
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <RevealText delay={0.1}>the services</RevealText>
            </motion.p>
          </div>
          <div className="flex">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
              className="mr-5"
            >
              <RevealText delay={0.1}>you need</RevealText>
            </motion.p>
            <motion.div className="w-50 rounded-md text-[#ff8833]/80 flex relative">
              <motion.span
                className="absolute left-0"
                initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.5 }}
              >
                <FaArrowRight />
              </motion.span>

              <motion.span
                className="absolute right-0"
                initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.7 }}
              >
                <FaChevronRight />
              </motion.span>
            </motion.div>
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <RevealText delay={0.1}>, right</RevealText>
            </motion.p>
          </div>
          <div className="flex gap-5 items-end">
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <RevealText delay={0.1}>at</RevealText>
            </motion.p>
            <button className="uppercase font-semibold bg-[#ff8833]/80 rounded-full py-8 px-16 text-white text-xl">
              Get the app
            </button>{" "}
            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <RevealText delay={0.1}>your app</RevealText>
            </motion.p>
          </div>
        </div>
      </div>
      <div className="h-screen bg-[#FEF4E7] section light"></div>
      <div className="h-screen bg-[#FF8833] section orange"></div>
    </section>
  );
}
