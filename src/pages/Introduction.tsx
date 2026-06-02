import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import image1 from "../assets/image_1.png";

const categories = [
  { name: "Actress", description: "Film & Theater" },
  { name: "Emcee", description: "Events & Hosting" },
  { name: "Model", description: "Fashion & Editorial" },
  { name: "Vlogger", description: "Content Creation" },
  { name: "Choreographer", description: "Movement & Dance" },
];

export default function Introduction() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    if (categoryName === "Vlogger") {
      navigate("/vlogs");
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden relative">
      {/* Home Icon */}
      <motion.button
        onClick={() => navigate("/")}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-6 left-6 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 hover:border-white/50 transition-all duration-300"
      >
        <Home size={20} />
      </motion.button>

      {/* Background with image */}
      <div className="absolute inset-0 z-0">
        <img
          src={image1}
          alt="Background"
          className="w-full h-full object-cover object-[50%_30%]"
          referrerPolicy="no-referrer"
        />
        {/* Dark gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full w-full flex items-center px-6 md:px-16 lg:px-24">
        {/* Left Side - Intro Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-white mb-6 leading-tight">
            Explore My <span className="text-brand-coral">Creative</span> Journey
          </h1>
          <p className="text-base md:text-lg text-white/80 leading-relaxed font-light mb-8">
            Discover the multifaceted dimensions of my career across diverse fields of performance and artistry.Shweta Maval is the epitome of hard work, passion, and talent. Perfect Actress, Chic Model, Incredible Dancer/Choreographer, and Outstanding
            Anchor is a unique blend of skill. People are captivated by her grace, charm, humor, flair, and presence of mind. She has performed in movies, television shows, short films, advertisements, and other acting roles; modeling assignments of all kinds; and the largest dance and choreography events. She is also prepared to rock your event because she has over 1500 international and national event experiences under her belt. She enjoys traveling and has worked in both domestic and international locations.
          </p>
        </motion.div>

        {/* Right Side - Category List */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex flex-col justify-center items-end max-w-md"
        >
          <div className="space-y-4 w-full max-w-sm">
            {categories.map((category, idx) => (
              <motion.button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative w-full flex items-center justify-between px-6 py-4 rounded-full border-2 transition-all duration-500 overflow-hidden bg-white/20 backdrop-blur-sm ${selectedCategory === category.name
                    ? "border-brand-coral bg-brand-coral text-white"
                    : "border-white/30 hover:border-brand-coral hover:bg-brand-coral"
                  }`}
              >
                {/* Background slide effect */}
                <div className={`absolute inset-0 bg-brand-coral translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out ${selectedCategory === category.name ? "translate-x-0" : ""
                  }`}></div>

                {/* Content */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className={`text-sm md:text-base font-bold uppercase tracking-wider transition-colors duration-300 ${selectedCategory === category.name
                      ? "text-white"
                      : "text-brand-ink group-hover:text-white"
                    }`}>
                    {category.name}
                  </span>

                  {/* Arrow indicator */}
                  <div className={`relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${selectedCategory === category.name
                      ? "bg-white text-brand-coral border-white"
                      : "bg-brand-coral/10 text-brand-coral border-brand-coral/30 group-hover:bg-white group-hover:text-brand-coral group-hover:border-white"
                    }`}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Selected Category Info */}
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8 text-right"
            >
              <p className="text-white/80 text-sm md:text-base font-light">
                Currently viewing: <span className="text-white font-semibold">{selectedCategory}</span>
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-brand-coral/5 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
}
