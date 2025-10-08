import React from "react";
import Title from "./Title";
import { caseStudiesItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const CaseStudies = () => {
  return (
    <section className="py-20 lg:py-32 xl:py-40" id="works">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <Title
          subtitle="Case studies"
          title="Our works describe why we are the best in the business"
          classes="lg:mx-auto lg:text-center"
        />

        {/* Card wrapper */}
        <div className="mt-24 grid md:grid-cols-2 gap-5 lg:gap-12">
          {caseStudiesItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="space-y-5"
            >
              {/* img */}
              <div className="max-w-max mx-auto">
                <img
                  src={item.img}
                  alt={item.title}
                  width={500}
                  height={item.height}
                  className="rounded-xl"
                />
              </div>
              {/* content */}
              <div className="space-y-1.5">
                <p>{item.subtitle}</p>
                <h3 className="text-gray-900">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link */}
        <motion.button
          variants={variants.fadeInUp}
          className="text-blue-700 hover:text-blue-900 mt-12 lg:mt-18 font-semibold"
        >
          <a href="#">See all works</a>
        </motion.button>
      </motion.div>
    </section>
  );
};

export default CaseStudies;
