import React from "react";
import Title from "./Title";
import { whyChooseUsItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const WhyChooseUs = () => {
  return (
    <section
      className="py-28 lg:py-36 xl:py-40 bg-gray-100 relative"
      id="why-us"
    >
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          subtitle="Why choose us"
          title="People choose us because we serve the best for everyone"
          classes="lg:text-center lg:mx-auto"
        />

        {/* Wrapper */}
        <div className="grid md:grid-cols-10 lg:justify-center gap-8 lg:gap-10 mt-10 lg:mt-14">
          {whyChooseUsItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="mt-10 lg:mt-16 flex items-start gap-5 md:col-span-5 card "
            >
              {/* icon */}
              <div className="w-20 h-20 rounded-lg flex items-center justify-center shrink-0 card-icon bg-[#473bf028]">
                <img src={item.icon} alt={item.title} width={35} height={35} />
              </div>

              {/* Content */}
              <div className="max-w-[300px] w-full">
                <h3 className="text-gray-800 mb-4">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <img
        src="/images/shape-5.svg"
        alt="shape"
        width={89}
        height={112}
        className="absolute top-40 -left-12 max-lg:hidden"
      />
    </section>
  );
};

export default WhyChooseUs;
