import React from "react";
import Title from "./Title";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const OurStory = () => {
  return (
    <section className="section" id="about">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <Title
          subtitle="Our Story"
          title="We know how everything works and why your business is failing over and over again."
        />

        {/* Wrapper */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-24  mt-14">
          <motion.div variants={variants.fadeIn} className="lg:order-1">
            {/* Image wrapper */}
            <div className="grid grid-cols-[1fr_0.7fr] items-center gap-10 lg:gap-20 mt-18 mb-20">
              <div className="relative max-w-max">
                <img
                  src="/images/img-1.png"
                  alt="image"
                  width={318}
                  height={332}
                />
                <img
                  src="/images/shape-3.svg"
                  alt="shape"
                  width={107}
                  height={109}
                  className="absolute -top-10 -right-10 -z-10"
                />
              </div>
              <div>
                <img
                  src="/images/img-2.png"
                  alt="image"
                  width={160}
                  height={167}
                />
              </div>
            </div>

            <p>
              We share common trends and strategies for improving your rental
              income and making sure you stay in high demand. With lots of
              unique blocks, you can easily build a page without coding. Build
              your next landing page.
            </p>
          </motion.div>
          {/* Image */}
          <motion.div variants={variants.fadeIn} className="lg:mt-32">
            <img src="/images/img-3.png" alt="image" width={445} height={565} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default OurStory;
