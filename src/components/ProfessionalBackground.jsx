import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProfessionalBackground() {
  const [open, setOpen] = useState(null);

  const items = [
    {
      title: "Education",
      content:
        "Doctor of Psychology, Clinical Psychology"
    },
    {
      title: "Licensure",
      content:
        "Licensed Clinical Psychologist, Santa Monica, California",
    },
    {
      title: "Certifications",
      content:
        "Cognitive Behavioral Therapy (CBT), EMDR-Informed Trauma Therapy, Mindfulness-Based Practices, Body-Oriented Techniques",
    },
  ];

  return (
    <section className="w-full bg-[#dedcd7] overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1c1c1c]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          My Professional Background
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="border-t border-black mt-10 mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />

        {items.map((item, i) => (
          <motion.div
            key={i}
            className="border-b border-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >

            {/* ROW */}
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between py-5 text-left"
            >
              <span className="text-xl sm:text-2xl text-[#1c1c1c]">
                {item.title}
              </span>

              <motion.span
                animate={{ rotate: open === i ? 45 : 0, scale: open === i ? 1.1 : 1 }}
                transition={{ duration: 0.25 }}
                className="text-3xl font-light text-[#1c1c1c]"
              >
                +
              </motion.span>
            </button>

            {/* CONTENT */}
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden"
                >
                  <motion.p
                    initial={{ y: -10 }}
                    animate={{ y: 0 }}
                    exit={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="pb-6 text-sm sm:text-base leading-relaxed text-[#1c1c1c] max-w-xl mx-auto"
                  >
                    {item.content}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ))}
      </div>
    </section>
  );
}
