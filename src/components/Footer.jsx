import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden">

      {/* Top Green Strip */}
      <motion.div
        className="h-14 bg-[#7C7A45]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ transformOrigin: "left" }}
      />

      {/* Main Footer */}
      <motion.div
        className="bg-[#e7e3dd] px-4 sm:px-6 lg:px-20 py-12 sm:py-14 md:py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 sm:gap-14 text-[#1f2f18]">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-5 sm:mb-6 md:mb-8 text-left">
              Lilac Template
            </h3>

            <p className="text-sm sm:text-base md:text-lg leading-6 md:leading-8 text-left">
             123th Street 45 W <br />
              Santa Monica, CA 90401
            </p>

            <div className="mt-5 sm:mt-6 md:mt-8 space-y-2 text-sm sm:text-base md:text-lg underline text-left">
              <p>email@example.com</p>
              <p>(555) 555-5555</p>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="grid grid-cols-2 gap-8 sm:gap-10 md:gap-16"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            {/* Hours */}
            <div className="text-left">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-5 md:mb-8">
                Hours
              </h4>

              <div className="text-sm sm:text-base md:text-lg leading-6 md:leading-8">
                <p>Monday – Friday</p>
                <p>10am – 6pm</p>
              </div>
            </div>

            {/* Find */}
            <div className="text-right">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-5 md:mb-8">
                Find
              </h4>

              <div className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-lg underline leading-6 md:leading-8">
                <p>Home</p>
                <p>Contact</p>
                <p>Blog</p>
              </div>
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

    </footer>
  );
}
