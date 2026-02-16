import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function BlogPostFour() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      className="bg-[#f8f7f3] min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Navbar />

      {/* BLOG POST CONTENT */}
      <motion.section
        className="max-w-5xl mx-auto px-6 pt-32 pb-24 text-center"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.p
          className="text-green-900 text-sm tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          01/14/22
        </motion.p>

        <motion.h1
          className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold text-green-900"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Building Inner Strength and Emotional Resilience
        </motion.h1>

        {/* PARAGRAPHS STAGGER */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto text-left text-green-900/80 text-lg leading-relaxed space-y-10"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.25 } },
          }}
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Emotional strength is not about ignoring fear or never feeling
            overwhelmed. It is about learning how to understand your reactions,
            calm your nervous system, and respond to challenges with greater
            awareness. Resilience grows when people feel supported, understood,
            and equipped with the right tools to regulate stress.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            The nervous system plays a central role in how we experience the
            world. When it is overloaded, even small situations can feel
            threatening or exhausting. When it is regulated, we are better able
            to think clearly, connect with others, and make balanced decisions.
            This regulation is a skill that can be learned and strengthened over
            time.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Simple practices like steady breathing, mindful movement, grounding
            exercises, and safe emotional expression can slowly retrain the
            body’s stress responses. These techniques help shift the system from
            constant alert mode into a state of safety and stability.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Supportive therapy and guided coaching can make this process easier.
            With consistent practice and the right guidance, people can build
            emotional flexibility, confidence, and a stronger sense of inner
            control.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Strength is not about doing everything alone — it is about learning
            how to support your mind and body in healthy, sustainable ways.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* PREVIOUS / NEXT */}
      <motion.section
        className="border-t border-green-900/20 py-14"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-green-900 font-semibold text-2xl sm:text-3xl">
          {/* PREVIOUS */}
          <button
            onClick={() => navigate("/blog3")}
            className="flex items-center gap-4 hover:opacity-70 transition"
          >
            <span className="text-4xl font-light">‹</span>
            <span>Blog Post Three</span>
          </button>

          {/* NO NEXT */}
          <div></div>
        </div>
      </motion.section>

      {/* FOOTER WITH ANIMATION */}
      <FooterBlock />
    </motion.main>
  );
}

function FooterBlock() {
  return (
    <motion.footer
      className="bg-[#f6f2eb] text-green-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.3 }}
      >
        {/* LEFT */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-semibold mb-6">Lilac Template</h2>
          <p className="text-lg leading-relaxed">
            123 Example Road <br />
            Minneapolis, MN
          </p>

          <div className="mt-6 space-y-2 text-lg underline">
            <p>email@example.com</p>
            <p>(555) 555-5555</p>
          </div>
        </motion.div>

        {/* HOURS */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-semibold mb-6">Hours</h3>
          <p className="text-lg leading-relaxed">
            Monday – Friday <br />
            10am – 6pm
          </p>
        </motion.div>

        {/* FIND */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-semibold mb-6">Find</h3>
          <div className="flex flex-col gap-3 text-lg underline">
            <a href="/" className="hover:opacity-70 transition">
              Home
            </a>
            <a href="/contact" className="hover:opacity-70 transition">
              Contact
            </a>
            <a href="/blog" className="hover:opacity-70 transition">
              Blog
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* BOTTOM BAR */}
      <motion.div
        className="bg-[#e9e4dc] text-center px-6 py-10 text-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <div className="flex flex-wrap justify-center gap-6 underline mb-6">
          <span>Privacy & Cookies Policy</span>
          <span>Good Faith Estimate</span>
          <span>Website Terms & Conditions</span>
          <span>Disclaimer</span>
        </div>

        <p className="mb-3">Website Template Credits: Go Bloom Creative</p>

        <p>All Rights Reserved © 2024 Your Business Name Here, LLC.</p>
      </motion.div>
    </motion.footer>
  );
}
