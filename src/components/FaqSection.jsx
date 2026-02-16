import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqImg from "../assets/Therapist.jpg";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "Do you offer online therapy?", a: "Yes, I provide secure telehealth sessions for clients located in California." },
    { q: "What therapy approaches do you use?", a: "CBT, EMDR, mindfulness-based practices, and body-oriented techniques." },
        { q: "What issues do you specialize in?", a: "Anxiety, panic, trauma, burnout, perfectionism, and chronic stress." },
  ];

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="w-full bg-[#F3EEE8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-20 flex flex-col lg:flex-row items-center gap-14">

        {/* IMAGE */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center lg:justify-start"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={faqImg}
            alt="faq"
            className="
              w-[220px]
              h-[320px]

              sm:w-[260px]
              sm:h-[380px]

              md:w-[300px]
              md:h-[450px]

              lg:w-80
              lg:h-[90vh]

              rounded-t-[300px]
              rounded-b-6xl
              object-cover
              shadow-sm
            "
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* FAQ CONTENT */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            FAQs
          </motion.h2>

          <div className="mt-10 border-t border-black">

            {faqs.map((item, i) => (
              <motion.div
                key={i}
                className="border-b border-black/40"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >

                <button
                  onClick={() => toggle(i)}
                  className="w-full grid grid-cols-[40px_1fr] py-4 text-left"
                >
                  <motion.span
                    className="text-3xl"
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {openIndex === i ? "−" : "+"}
                  </motion.span>

                  <span className="text-xl sm:text-2xl font-medium">
                    {item.q}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="pl-10 pb-4 leading-relaxed overflow-hidden"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </AnimatePresence>

              </motion.div>
            ))}

          </div>
        </motion.div>

      </div>
    </section>
  );
}
