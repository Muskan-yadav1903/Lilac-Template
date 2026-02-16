import React from "react";
import { motion } from "framer-motion";

import burnout from "../assets/image2.webp";
import relationships from "../assets/image1.avif";
import selfEsteem from "../assets/images3.jpg";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Specialties() {
  const specialties = [
    {
      title: "Anxiety & Panic Support",
      desc: "Support for chronic worry, tension, overthinking, and panic symptoms using CBT, mindfulness, and practical tools.",
      img: burnout,
    },
    {
      title: "Trauma Therapy (EMDR + Stabilization)",
      desc: "Trauma-focused therapy for single-event or complex trauma, paced carefully with safety and nervous-system regulation.",
      img: relationships,
    },
    {
      title: "Burnout & Perfectionism Recovery",
      desc: "Therapy for high-achieving professionals struggling with burnout, pressure, and emotional exhaustion.",
      img: selfEsteem,
    },
  ];

  return (
    <section
      id="specialties"
      className="px-4 sm:px-6 md:px-20 py-16 sm:py-20 bg-[#f7f5f1]"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center text-[#1c1c1c]"
      >
        My Services
      </motion.h2>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 sm:mt-16"
      >
        {specialties.map((item, index) => (
          <motion.div
            key={index}
            variants={card}
            whileHover={{ y: -8 }}
            className="bg-[#dedcd7] pt-10 px-6 pb-10 flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 border border-black rounded-2xl"
          >
            {/* Heading */}
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1c1c1c]">
              {item.title}
            </h3>

            {/* Content */}
            <p className="mt-4 text-[#1c1c1c] text-sm leading-relaxed">
              {item.desc}
            </p>

            {/* Circle Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="mt-8 sm:mt-10 w-44 h-44 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-[#f7f5f1] mx-auto"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
