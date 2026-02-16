import { motion } from "framer-motion";
import therapistImg from "../assets/Dr Maya Reynolds.png";
import { useNavigate } from "react-router-dom";

export default function AboutIntro() {
  const navigate = useNavigate();

  return (
    <section id="about" className="w-full bg-[#dedcd7] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">

        {/* TEXT — LEFT */}
        <motion.div
          className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-16 text-center lg:text-left order-2 lg:order-1"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1c1c1c]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Meet Dr. Maya Reynolds, PsyD
          </motion.h2>

          <motion.p
            className="mt-6 text-[#1c1c1c] leading-relaxed max-w-md mx-auto lg:mx-0 text-[15px] sm:text-[16px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            CBT, EMDR, mindfulness, body-oriented techniques <br />
            Warm, collaborative, grounded approach <br />
            Licensed Clinical Psychologist <br />
            Adults + high-achievers
          </motion.p>

          {/* BUTTON (EXACT TEMPLATE STYLE) */}
          <motion.button
            onClick={() => navigate("/contact")}
            className="
              mt-12
              border border-[#1c1c1c]
              px-12 py-4
              text-[12px] sm:text-[13px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#1c1c1c]
              hover:bg-[#1c1c1c]
              hover:text-white
              transition-all
              duration-300
              mx-auto lg:mx-0
            "
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Read More About Dr. Maya →
          </motion.button>
        </motion.div>

        {/* IMAGE — RIGHT */}
        <motion.div
          className="w-full lg:w-1/2 h-[450px] lg:h-screen order-1 lg:order-2"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={therapistImg}
            alt="Therapist"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

      </div>
    </section>
  );
}
