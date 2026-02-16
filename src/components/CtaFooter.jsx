import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CtaFooter() {
  const navigate = useNavigate();

  return (
    <motion.footer
      id="contact"
      className="w-full bg-[#7C7A45] text-white overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 py-24 text-center">

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-semibold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ready to Feel More Like Yourself Again?
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          className="mt-6 sm:mt-8 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-gray-200"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          If you’re feeling overwhelmed by anxiety, burnout, or the effects of past experiences, therapy can help you reconnect, feel regulated, and move forward with clarity.
        </motion.p>

        {/* Button */}
        <motion.button
          onClick={() => navigate("/contact")}
          className="mt-10 sm:mt-12 border border-white px-8 py-3 sm:py-4 text-sm tracking-wide hover:bg-white hover:text-black transition"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Book a Consultation →
        </motion.button>

      </div>
    </motion.footer>
  );
}
