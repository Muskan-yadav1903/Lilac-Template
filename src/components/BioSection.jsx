import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import heroMain from "../assets/Dr Maya Reynolds.png";
import heroCircle from "../assets/tools.webp";

export default function HeroPage() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="w-full bg-[#dedcd7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 flex flex-col-reverse lg:flex-row items-center gap-14">

        {/* LEFT TEXT */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Hi, I’m Dr. Maya Reynolds, PsyD.
          </motion.h1>

          <motion.p
            className="text-slate-600 max-w-md mx-auto lg:mx-0 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            I’m Dr. Maya Reynolds, PsyD, a licensed clinical psychologist in Santa Monica, California. I help adults struggling with anxiety, chronic stress, burnout, and the lasting effects of trauma—especially high-achieving individuals who feel overwhelmed or stuck in overthinking.

            My approach is warm, collaborative, and grounded, using evidence-based methods like CBT, EMDR, mindfulness, and body-based techniques. I offer in-person sessions in Santa Monica and secure telehealth across California, with a focus on helping clients feel safer, more regulated, and more connected to themselves.
          </motion.p>

          <motion.button
            onClick={() => navigate("/contact")}
            className="border border-slate-500 px-6 py-2 text-sm tracking-wide hover:bg-slate-800 hover:text-white transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            LET’S CHAT →
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          className="w-full lg:w-1/2 relative flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >

          {/* MAIN IMAGE */}
          <motion.div
            className="
              w-full
              max-w-[240px]
              sm:max-w-[300px]
              md:max-w-[340px]
              lg:max-w-[380px]
              rounded-t-[200px]
              rounded-b-3xl
              overflow-hidden
              shadow-xl
            "
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={heroMain}
              alt="flowers"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* FLOATING CIRCLE */}
          <motion.div
            className="
              absolute
              -bottom-6
              right-2
              w-[120px]
              h-[120px]
              sm:w-[150px]
              sm:h-[150px]
              md:w-[180px]
              md:h-[180px]
              rounded-full
              overflow-hidden
              shadow-lg
            "
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={heroCircle}
              alt="detail"
              className="w-full h-full object-cover"
            />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
