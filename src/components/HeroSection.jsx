import { motion } from "framer-motion";
import heroFlowers from "../assets/nature.jpg";

export default function HeroSection() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <section className="bg-[#f8f7f3]">
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-20 flex flex-col lg:flex-row items-center gap-20">

        {/* IMAGE */}
        <motion.div
          className="lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img
            src={heroFlowers}
            alt="nature"
            className="w-[420px] h-[650px] object-cover rounded-t-[240px]"
          />
        </motion.div>

        {/* TEXT */}
        <motion.div
          className="lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl lg:text-6xl font-bold text-green-900 leading-tight">
            Anxiety & Trauma Therapy in Santa Monica, CA
          </h1>

          <p className="mt-6 text-green-900/70">
            Therapy for adults who feel overwhelmed by anxiety, stress, burnout,
            or past experiences.
            <br />
          </p>

          {/* OUTLINE BUTTON */}
          <button
            onClick={handleRefresh}
            className="mt-10 border border-green-900 px-10 py-4 text-sm tracking-wide hover:bg-green-900 hover:text-white transition"
          >
            Book a Session →
          </button>
        </motion.div>

      </div>
    </section>
  );
}
