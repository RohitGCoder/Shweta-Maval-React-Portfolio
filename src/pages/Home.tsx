import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import image1 from "../assets/image_1.png";
import image2 from "../assets/image_2.png";
import image3 from "../assets/image_3.png";

const images = [image1, image2, image3];

export default function Home() {
  const navigate = useNavigate();
  const [shouldSlide, setShouldSlide] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const slideTimer = setTimeout(() => {
      setShouldSlide(true);
    }, 1500);

    const slideshowInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    // Handle Enter key press
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        navigate("/introduction");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(slideTimer);
      clearInterval(slideshowInterval);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  return (
    <div className="h-screen w-screen overflow-hidden relative select-none">
      <motion.div
        initial={{ opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-100 flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-12 pt-32"
      >
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-center flex-1"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-ink mb-4 font-headline leading-none">
            Shweta <br /> Maval
          </h1>
          <p className="text-[10px] uppercase tracking-[0.5em] text-brand-coral mb-8 font-bold">
            ACTRESS, EMCEE, MODEL, VLOGGER
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/introduction")}
            className="group relative flex justify-self-center items-center gap-6 px-10 py-4 rounded-full border border-brand-ink/10 hover:border-brand-coral transition-all duration-700 overflow-hidden"
          >
            <div className="absolute inset-0 bg-brand-coral translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <span className="relative z-10 text-xs uppercase tracking-[0.4em] font-bold group-hover:text-white transition-colors">
              Enter Experience
            </span>
            <div className="relative z-10 w-10 h-10 rounded-full bg-brand-coral group-hover:bg-white flex items-center justify-center text-white group-hover:text-brand-coral transition-all duration-500">
              <Play size={16} fill="currentColor" />
            </div>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{
            x: shouldSlide ? -40 : 0,
            opacity: 1,
          }}
          transition={{
            x: {
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
              delay: shouldSlide ? 0 : 0.5,
            },
            opacity: { duration: 1, delay: 0.5 },
          }}
          className="flex-1 h-[70vh] md:h-[90vh] relative flex items-end justify-center"
        >
          {/* Subtle Glow behind the subject */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] bg-brand-coral/20 blur-[120px] rounded-full pointer-events-none"></div>

          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentImageIndex}
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
                filter:
                  "blur(10px) drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
              }}
              animate={{
                opacity: 1,
                scale: [1, 1.05],
                y: 0,
                filter:
                  "blur(0px) drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
              }}
              exit={{
                opacity: 0,
                scale: 1.1,
                y: -20,
                filter:
                  "blur(10px) drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
              }}
              transition={{
                opacity: { duration: 0.8 },
                scale: { duration: 3, ease: "linear" },
                y: { duration: 0.8 },
                filter: { duration: 0.8 },
              }}
              alt="Shweta Maval"
              className="absolute bottom-0 h-full w-auto object-contain object-bottom will-change-[transform,filter]"
              src={images[currentImageIndex]}
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-paper/20 to-transparent pointer-events-none"></div>
        </motion.div>
      </motion.div>
    </div>
  );
}
