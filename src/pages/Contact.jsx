import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import img1 from "../assets/pic3.png";
import img2 from "../assets/Dr Maya Reynolds.png";
import mapImg from "../assets/map.png";

import social1 from "../assets/office2.jpeg";
import social2 from "../assets/pic2.jpg";
import social3 from "../assets/office1.jpeg";
import social4 from "../assets/pic1.webp";

export default function Contact() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-16 py-10 bg-[#cfcdd3]">
        <Link to="/">
          <h2 className="text-2xl font-semibold text-[#1f2f18]">
            Lilac Template
          </h2>
        </Link>

        <div className="flex gap-10 text-[#1f2f18]">
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* CONTACT TOP */}
      <section className="bg-[#cfcdd3] py-20">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-[66px] px-20 leading-tight font-semibold text-[#1f2f18]">
              Let’s Connect

            </h1>

            <p className="mt-10 px-20 text-[#1f2f18]/80 max-w-md leading-7">
              Starting therapy is courageous. <br />
<br />
              Get in touch for questions, or to book a free 15-minute consultation.
            </p>

            {/* IMAGES */}
            <div className="relative mt-4 w-[320px] ml-20">
              <motion.img
                src={img1}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-[220px] h-[330px] object-cover rounded-t-[180px]"
              />

              <motion.img
                src={img2}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-[150px] h-[150px] object-cover rounded-full absolute right-[-10px] bottom-1"
              />
            </div>
          </motion.div>

          {/* GREEN BOX */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#1f2f18] text-white p-10 mt-24 lg:-ml-20 text-left w-fit max-w-[520px]"
          >
            <p className="text-sm leading-7 text-white/80">
              <strong>SESSION OPTIONS:</strong> I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located anywhere in California. Sessions are warm, collaborative, and structured enough to feel supportive—while still leaving space for reflection and depth.
            </p>
          </motion.div>

        </div>
      </section>

      {/* BOOK APPOINTMENT SECTION */}
      <section className="bg-[#ede9e3] py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center px-6"
        >
          <h2 className="text-5xl font-semibold text-[#1f2f18] mb-10">
            Request a Consultation
          </h2>

          <p className="text-[#1f2f18]/80 leading-8">
            If you’re feeling overwhelmed by anxiety, panic, trauma, or burnout, therapy can help you feel more grounded and supported.
            You can reach out to request a consultation, and I’ll follow up with availability and next steps.
          </p>
        </motion.div>
      </section>

      {/* MY OFFICE SECTION */}
      <section className="bg-[#7c7b45] py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-16 grid lg:grid-cols-2 gap-20 items-center text-white"
        >

          {/* LEFT INFO */}
          <div className="space-y-10">

            <div>
              <h3 className="text-4xl mb-4">My Office</h3>
              <p className="text-lg leading-7">
                123th Street 45 W <br />
                Santa Monica, CA 90401
              </p>
            </div>

            <div>
              <h3 className="text-4xl mb-4">Availability</h3>
              <p className="text-lg leading-7">
                Sessions are available by appointment. <br />
                In-person in Santa Monica and telehealth across California.
              </p>
            </div>

          </div>

          {/* MAP IMAGE */}
          <motion.img
            src={mapImg}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-[520px]"
          />
        </motion.div>
      </section>

      {/* NEXT STEPS SECTION */}
      <section className="bg-[#fbf6ef] py-32 border-t border-[#1f2f18]/20">
        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-[48px] font-semibold text-[#1f2f18] mb-6">
            Next Steps to Get Started
          </h2>

          <p className="text-[#1f2f18]/80 max-w-2xl leading-8 mb-16">
            Many high-achieving adults appear “fine” on the outside, while privately feeling exhausted, emotionally on edge, or stuck in constant overthinking.
            Therapy can offer a calm space to slow down, feel supported, and begin healing.
          </p>

          {/* STEPS */}
          <div className="grid md:grid-cols-3 gap-12 mb-20">

            <div className="border border-[#1f2f18]/20 p-10 bg-white">
              <h3 className="text-2xl font-semibold text-[#1f2f18] mb-4">
                1. Reach Out
              </h3>
              <p className="text-[#1f2f18]/80 leading-7">
                Send a message sharing what you’re currently struggling with and what kind of support you’re looking for.
              </p>
            </div>

            <div className="border border-[#1f2f18]/20 p-10 bg-white">
              <h3 className="text-2xl font-semibold text-[#1f2f18] mb-4">
                2. Consultation
              </h3>
              <p className="text-[#1f2f18]/80 leading-7">
                We’ll connect briefly to talk through your goals, answer questions, and explore whether working together feels like the right fit.
              </p>
            </div>

            <div className="border border-[#1f2f18]/20 p-10 bg-white">
              <h3 className="text-2xl font-semibold text-[#1f2f18] mb-4">
                3. Begin Therapy
              </h3>
              <p className="text-[#1f2f18]/80 leading-7">
                Sessions are available in-person in Santa Monica, or through secure telehealth for clients located anywhere in California.
              </p>
            </div>

          </div>

          {/* IMAGES */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[social1, social2, social3, social4].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="w-full h-[280px] object-cover"
              />
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#fbf6ef] border-t-2 border-black/20">

        {/* TOP FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-12 py-20 grid md:grid-cols-3 gap-40 text-[#1f2f18]"
        >

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-8">
              Lilac Template

            </h3>

            <p className="leading-7">
              123th Street 45 W <br />
              Santa Monica, CA 90401
            </p>

            <div className="mt-8 space-y-3 underline">
              <p>hello@drmayareynolds.com</p>
              <p>(310) 555-0199</p>
            </div>
          </motion.div>

          {/* CENTER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-medium mb-6">Sessions</h4>

            <p className="leading-7">
              By Appointment Only <br />
              In-Person & Telehealth Available
            </p>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <h4 className="text-xl font-medium mb-6">Explore</h4>

            <ul className="space-y-4 underline">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </motion.div>

        </motion.div>

        {/* BOTTOM BAR */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-[#e6e1d8] py-10 text-center text-sm"
        >
          <div className="flex flex-wrap justify-center gap-6 underline mb-6">
            <span>Privacy & Cookies Policy</span>
            <span>Good Faith Estimate</span>
            <span>Website Terms & Conditions</span>
            <span>Disclaimer</span>
          </div>

          <p className="mb-4">
            Website Template Credits: Go Bloom Creative
          </p>

          <p>
            All Rights Reserved © 2024 Dr. Maya Reynolds, PsyD.
          </p>
        </motion.div>

      </footer>

    </motion.main>
  );
}
