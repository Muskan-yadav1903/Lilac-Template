import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function BlogPostTwo() {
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
          05/18/20
        </motion.p>

        <motion.h1
          className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold text-green-900"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          When Stress Becomes Something More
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
            Burnout and depression are often confused because they share similar
            symptoms like exhaustion, low motivation, and emotional withdrawal.
            However, they are not the same. Understanding the difference is
            important because the kind of support and recovery approach needed
            can be very different.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Burnout is usually connected to long-term stress — especially from
            work, caregiving, or ongoing responsibility without enough rest or
            recognition. It often shows up as emotional exhaustion, irritability,
            reduced performance, and a feeling of being mentally drained. People
            experiencing burnout can still feel relief or enjoyment when they
            step away from the stressful environment.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Depression, on the other hand, affects the whole emotional system. It
            may include persistent sadness, hopelessness, numbness, loss of
            interest in things once enjoyed, changes in sleep or appetite, and
            difficulty finding meaning or energy in daily life. Unlike burnout,
            these feelings often continue even after taking breaks or reducing
            workload.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Another key difference is that burnout is typically situation-based,
            while depression is more global — it touches multiple areas of life.
            Someone with burnout might say, “I can’t handle my job anymore,”
            while someone with depression may feel, “I can’t handle anything
            anymore.”
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            Both experiences are real and valid, and both deserve attention and
            care. Therapy and supportive guidance can help you understand what
            you’re experiencing and move toward recovery with practical tools and
            emotional support. You don’t have to go through it alone.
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
          <button
            onClick={() => navigate("/blog1")}
            className="flex items-center gap-4 hover:opacity-70 transition"
          >
            <span className="text-4xl font-light">‹</span>
            <span>Blog Post One</span>
          </button>

          <button
            onClick={() => navigate("/blog3")}
            className="flex items-center gap-4 hover:opacity-70 transition"
          >
            <span>Blog Post Three</span>
            <span className="text-4xl font-light">›</span>
          </button>
        </div>
      </motion.section>

      {/* FOOTER */}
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
