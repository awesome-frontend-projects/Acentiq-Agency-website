import React from "react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Hero = () => {
  return (
    <section className="py-32 lg:py-[150px_120px] bg-cyan-50/86" id="home">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-center"
      >
        {/* Content */}
        <div className="text-center lg:text-left mx-auto">
          <motion.p variants={variants.fadeInUp} className="subtitle">
            Shift your business into high gear.
          </motion.p>
          <motion.h1
            variants={variants.fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl mt-2.5 "
          >
            Build and grow your business faster with{" "}
            <span className="relative inline-block before:absolute before:-inset-1 before:block before:-skew-y-3 before:bg-cyan-800">
              <span className="relative text-white">Acentiq.</span>
            </span>
          </motion.h1>
          <motion.p
            variants={variants.fadeInUp}
            className="py-[14px_32px] max-w-[460px] max-lg:mx-auto"
          >
            With a variety of flexible design blocks, building your consultancy
            website is just a few clicks away.
          </motion.p>
          <motion.button
            variants={variants.fadeInUp}
            className="primary-btn uppercase"
          >
            Learn more
          </motion.button>
        </div>
        {/* banner */}
        <motion.figure
          variants={variants.fadeIn}
          className="relative max-w-max mx-auto"
        >
          <img
            src="/images/hero-img.png"
            alt="hero banner"
            width={463}
            height={504}
            className=""
          />

          {/* shape 1 */}
          <img
            src="/images/shape-1.svg"
            alt="shape"
            width={124}
            height={108}
            className="absolute bottom-0 left-0"
          />
          {/* shape 2 */}
          <img
            src="/images/shape-2.svg"
            alt="shape"
            width={25}
            height={79}
            className="absolute bottom-0 right-0"
          />
          {/* shape 3 */}
          <img
            src="/images/shape-3.svg"
            alt="shape"
            width={107}
            height={109}
            className="absolute top-0 right-0 -z-10"
          />
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default Hero;
