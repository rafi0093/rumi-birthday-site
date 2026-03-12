import { motion } from "framer-motion";
import { useState } from "react";

// Correct image imports
import pic1 from "./assets/1.jpeg";
import pic2 from "./assets/2.jpg";
import pic3 from "./assets/3.jpg";
import pic4 from "./assets/4.jpeg";
import pic5 from "./assets/5.jpeg";
import pic6 from "./assets/6.jpg";
import pic7 from "./assets/7.jpg";
import pic8 from "./assets/8.jpeg";
import pic9 from "./assets/9.jpg";
import pic10 from "./assets/10.jpg";
import pic11 from "./assets/11.jpg";
import pic12 from "./assets/12.jpeg";
import pic13 from "./assets/13.jpg";
import pic14 from "./assets/14.jpg";
import pic15 from "./assets/15.jpg";
import pic16 from "./assets/17.jpeg";
import pic17 from "./assets/18.jpeg";
import pic18 from "./assets/19.jpg";
import pic19 from "./assets/20.jpg";
import pic20 from "./assets/21.jpg";

export default function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [showMemories, setShowMemories] = useState(false);

  const messages = [
    "Rumi❤️, তোমার হাসিটা আমার প্রিয়।",
    "তুমি পাশে থাকলে মনে হয় পৃথিবীর সব কষ্টই সহজ হয়ে যায় 🥺।",
    "তোমার সাথে কাটানো প্রতিটা মুহূর্ত আমার কাছে অমূল্য।",
    "আমি চাই সব সময় তুমি আমার পাশে থাকো ❤️",
    "Rumi❤️ তুমি আমার জীবনের সবচেয়ে সুন্দর অধ্যায়",
    "I LOVE YOU SO MUCH PAKHI❤️"
  ];

  const images = [
    pic1, pic2, pic3, pic4, pic5,
    pic6, pic7, pic8, pic9, pic10,
    pic11, pic12, pic13, pic14, pic15,
    pic16, pic17, pic18, pic19, pic20
  ];

  return (
    <div className="min-h-screen bg-pink-300 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold text-white"
      >
        Happy Birthday Rumi❤️ 🎂
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-xl text-white max-w-xl"
      >
        Rumi❤️ তুমি আমার জীবনের সবচেয়ে সুন্দর মানুষ।
        তোমার হাসি আমার পৃথিবীটাকে আলোকিত করে।
      </motion.p>

      {/* First Photos */}
      <div className="grid grid-cols-2 gap-4 mt-10">
        <img
          src={pic1}
          className="w-40 h-40 object-cover rounded-xl shadow-lg hover:scale-110 transition"
        />
        <img
          src={pic2}
          className="w-40 h-40 object-cover rounded-xl shadow-lg hover:scale-110 transition"
        />
      </div>

      {/* Surprise Button */}
      <button
        onClick={() => setShowSurprise(true)}
        className="mt-10 bg-white text-pink-500 px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
      >
        Click for Surprise 🎁
      </button>

      {/* Surprise Message */}
      {showSurprise && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-white text-lg max-w-md p-4 bg-pink-400 rounded-xl shadow-lg"
        >
          Rumi❤️  
          তোমার সাথে কাটানো প্রতিটা মুহূর্ত আমার কাছে অমূল্য।  
          আমি সবসময় চাই তুমি হাসিখুশি থাকো।  
          <br />
          Happy Birthday Again ❤️ & I LOVE YOU SO SO MUCH JAN❤️ LOVE YOU FOREVER ❤️

          <button
            onClick={() => setShowMemories(true)}
            className="mt-4 bg-white text-pink-500 px-4 py-2 rounded-full shadow hover:scale-105 block mx-auto"
          >
            Show Our Memories 💖
          </button>
        </motion.div>
      )}

      {/* Memories Section */}
      {showMemories && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl"
        >
          {images.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="w-32 h-32 object-cover rounded-xl shadow-lg hover:scale-110 transition"
            />
          ))}

          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 + i * 0.3 }}
              className="col-span-2 bg-pink-400 p-4 rounded-xl text-white"
            >
              {msg}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none">
        <span className="absolute text-2xl animate-bounce left-[10%]">❤️</span>
        <span className="absolute text-2xl animate-bounce left-[30%] delay-200">❤️</span>
        <span className="absolute text-2xl animate-bounce left-[50%] delay-500">❤️</span>
        <span className="absolute text-2xl animate-bounce left-[70%] delay-700">❤️</span>
        <span className="absolute text-2xl animate-bounce left-[90%] delay-1000">❤️</span>
      </div>

    </div>
  );
}