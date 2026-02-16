import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function BlogPostOne() {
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
          03/11/19
        </motion.p>

        <motion.h1
          className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold text-green-900"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Understanding Anxiety & Trauma Therapy
        </motion.h1>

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
            Anxiety often shows up quietly at first — through constant
            overthinking, restlessness, difficulty sleeping, or a feeling that
            something is always wrong even when things seem fine. Many times,
            these responses are not random. They are connected to past stressful
            or overwhelming experiences that the nervous system is still holding
            onto.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Trauma is not limited to major life events. It can develop from
            repeated emotional stress, unsafe environments, relationship wounds,
            workplace pressure, or long periods of feeling unsupported. Over
            time, these experiences can shape how safe we feel, how we respond
            to challenges, and how our body reacts to everyday situations.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Anxiety and trauma therapy focuses on creating a safe and steady
            space where you can understand your triggers and responses without
            judgment. Instead of forcing you to relive painful memories, therapy
            helps you build awareness, emotional regulation, and practical coping
            tools so your mind and body can begin to feel secure again.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Through guided conversations, grounding practices, and nervous-system
            based techniques, therapy supports you in slowing down your reactions
            and regaining a sense of control. Small shifts — like recognizing
            patterns, setting boundaries, and calming the body — can create
            meaningful long-term change.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            You don’t have to carry anxiety alone. With the right support,
            healing is possible, resilience can grow, and a calmer, more balanced
            life can be rebuilt step by step.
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
          <div></div>

          <button
            onClick={() => navigate("/blog2")}
            className="flex items-center gap-4 hover:opacity-70 transition"
          >
            <span>Blog Post Two</span>
            <span className="text-4xl font-light">›</span>
          </button>
        </div>
      </motion.section>

      {/* FOOTER */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="bg-[#f6f2eb] text-green-900"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.3 }}
          className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-12"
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="bg-[#e9e4dc] text-center px-6 py-10 text-sm"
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
    </motion.main>
  );
}
