import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import mainImg from "../assets/office2.jpeg";
import smallImg from "../assets/office1.jpeg";

export default function OfficeTourPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#d2d1ce] flex items-center justify-center px-4 sm:px-6 py-24 sm:py-32">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center md:text-left space-y-6"
        >
          <span className="inline-block text-xs tracking-widest text-slate-500 uppercase">
            Our Office
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
            A Calm Space for Healing in Santa Monica
          </h1>

          <p className="text-slate-600 max-w-md mx-auto md:mx-0 leading-relaxed">
            My office is a quiet, private space designed to feel calm and grounding, with natural light and a comfortable, uncluttered environment. Many clients share that the space itself helps them feel more at ease when they arrive.
          </p>

          <motion.button
            onClick={() => navigate("/blog")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 inline-flex items-center gap-2 border border-slate-800 px-8 py-3 text-sm tracking-wide text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300 rounded-full"
          >
            Book Office Tour
            <span className="text-lg">→</span>
          </motion.button>
        </motion.div>

        {/* Right Images */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative flex justify-center md:justify-end group"
        >
          {/* Main Image */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="w-72 sm:w-80 h-[380px] sm:h-[420px] rounded-[32px] overflow-hidden shadow-2xl"
          >
            <img
              src={mainImg}
              alt="office"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Small Floating Image */}
          <motion.div
            initial={{ rotate: 6, y: 20 }}
            whileHover={{ rotate: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="absolute -bottom-6 sm:-bottom-10 -left-4 sm:-left-10 w-32 sm:w-40 h-32 sm:h-40 rounded-3xl overflow-hidden shadow-xl border-4 border-white"
          >
            <img
              src={smallImg}
              alt="office detail"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
