import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import heroFlowers from "../assets/blog1.jpg";

import blog1 from "../assets/blog2.avif";
import blog2 from "../assets/blog5.png";
import blog3 from "../assets/blog4.webp";
import blog4 from "../assets/blog3.jpg";

import Navbar from "../components/Navbar";

/* VARIANTS */
const section = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export default function HeroSection() {
  const navigate = useNavigate();

  // ✅ Page open hote hi scroll top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogs = [
    {
      img: blog1,
      date: "03/11/19",
      title: "Understanding Anxiety & Trauma Therapy",
      link: "/blog1",
    },
    {
      img: blog2,
      date: "05/18/20",
      title: "When Stress Becomes Something More",
      link: "/blog2", // ✅ BLOG2 LINK
    },
    {
      img: blog3,
      date: "09/02/21",
      title: " How the Body Holds Stress",
      link: "/blog3",
    },
    {
      img: blog4,
      date: "01/14/22",
      title: "Building Inner Strength and Emotional Resilience",
      link: "/blog4",
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Navbar />

      {/* HERO */}
      <motion.section
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="bg-[#f8f7f3]"
      >
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 flex flex-col lg:flex-row items-center gap-20">
          {/* IMAGE */}
          <motion.div
            variants={item}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <img
              src={heroFlowers}
              alt="Hero Flowers"
              className="w-[260px] sm:w-[320px] lg:w-[420px] h-[420px] sm:h-[520px] lg:h-[650px] object-cover rounded-t-[220px]"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-900 leading-tight"
            >
              Therapy Insights & Resources
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-green-900/70 max-w-md mx-auto lg:mx-0"
            >
              Thoughtful reflections and practical tools for anxiety, burnout,
              trauma recovery, and emotional regulation—written for high-achieving
              adults navigating stress and overthinking in a fast-paced world.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* BLOG */}
      <motion.section
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="bg-[#eee9e1] py-24"
      >
        <motion.div
          variants={stagger}
          className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16"
        >
          {blogs.map((blog, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -10 }}
              className="relative overflow-hidden cursor-pointer"
              onClick={() => navigate(blog.link)}   // ✅ CLICK NAVIGATION
            >
              {/* IMAGE */}
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-[420px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* TEXT ON IMAGE */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-sm tracking-wide opacity-90">{blog.date}</p>

                <h2 className="mt-2 text-3xl font-semibold leading-snug">
                  {blog.title}
                </h2>

                <p className="mt-4 underline text-sm">Read More</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* SUBSCRIBE */}
      <motion.section
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="bg-[#7d7b45] py-20"
      >
        <motion.div
          variants={stagger}
          className="max-w-4xl mx-auto px-6 text-center border border-white/70 py-16"
        >
          <motion.h2 variants={item} className="text-4xl text-white mb-6">
            Subscribe
          </motion.h2>

          <motion.p variants={item} className="text-white/80 mb-12">
            Sign up with your email address to receive news and updates.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-10"
          >
            <input
              placeholder="Email Address"
              className="px-6 py-4 w-80 outline-none"
            />

            <button className="border border-white text-white px-10 py-4 hover:bg-white hover:text-[#7d7b45] transition">
              SIGN UP
            </button>
          </motion.div>

          <motion.p variants={item} className="text-white/70 text-sm">
            We respect your privacy.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* FOOTER */}
      <motion.footer
        variants={section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="h-12 bg-[#7C7A45]" />

        <motion.div
          variants={stagger}
          className="bg-[#e7e3dd] px-6 sm:px-20 py-16"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 text-[#1f2f18]">
            <motion.div variants={item}>
              <h3 className="text-4xl font-semibold mb-8">Lilac Template</h3>
              <p>
                123 Example Road <br />
                Minneapolis, MN
              </p>
              <div className="mt-8 underline">
                <p>email@example.com</p>
                <p>(555) 555-5555</p>
              </div>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-2 gap-10">
              <div>
                <h4 className="text-3xl font-semibold mb-6">Hours</h4>
                <p>Monday – Friday</p>
                <p>10am – 6pm</p>
              </div>

              <div className="underline">
                <h4 className="text-3xl font-semibold mb-6 no-underline">
                  Find
                </h4>
                <p>Home</p>
                <p>Contact</p>
                <p>Blog</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Legal */}
        <motion.div
          className="bg-[#ddd8d1] text-center px-4 sm:px-6 py-6 sm:py-8 md:py-10 text-[#1f2f18]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 underline text-xs sm:text-sm md:text-base">
            <span>Privacy & Cookies Policy</span>
            <span>Good Faith Estimate</span>
            <span>Website Terms & Conditions</span>
            <span>Disclaimer</span>
          </div>

          <p className="mt-4 sm:mt-5 md:mt-6 text-xs sm:text-sm md:text-base">
            Website Template Credits:{" "}
            <span className="underline">Go Bloom Creative</span>
          </p>

          <p className="mt-4 sm:mt-6 md:mt-8 text-xs sm:text-sm md:text-base">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </motion.div>
      </motion.footer>
    </motion.main>
  );
}
