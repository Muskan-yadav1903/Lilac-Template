import { motion } from "framer-motion";
import challengeImg from "../assets/challenges.webp";
import { useNavigate } from "react-router-dom";

export default function ChallengesSection() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#d1ccdc] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row">

        {/* IMAGE — LEFT */}
        <motion.div
          className="w-full lg:w-1/2 h-[450px] lg:h-screen order-1 lg:order-1"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={challengeImg}
            alt="challenge"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* TEXT — RIGHT */}
        <motion.div
          className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-16 text-center lg:text-left order-2 lg:order-2"
          initial={{ opacity: 0, x: 80 }}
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
            Facing Anxiety, Burnout, or Trauma Alone Can Feel Exhausting
          </motion.h2>

          <motion.p
            className="mt-6 text-[#1c1c1c] leading-relaxed max-w-md mx-auto lg:mx-0 text-[15px] sm:text-[16px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Many high-achieving adults look “fine” on the outside—while privately
            feeling overwhelmed, emotionally drained, or stuck in constant
            overthinking. You may be carrying anxiety, panic, chronic stress, or
            the lingering effects of past experiences that still impact your
            confidence, relationships, or sense of safety.
            <br />
            <br />
            Therapy can be a space to slow down, reconnect with yourself, and
            begin feeling more regulated—both emotionally and physically.
          </motion.p>

          {/* BUTTON (IMAGE STYLE) */}
          <motion.button
            onClick={() => navigate("/contact")}
            className="
              mt-12
              inline-flex items-center justify-center gap-3
              border border-[#1c1c1c]
              px-10 py-4
              rounded-full
              text-[12px] sm:text-[13px]
              font-medium
              tracking-[0.2em]
              uppercase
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
            Explore Therapy Options
            <span className="text-lg">→</span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
