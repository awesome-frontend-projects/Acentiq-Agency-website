import React from "react";
import { testimonialsItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Testimonials = () => {
  return (
    <motion.section
      variants={variants.staggerContainer}
      whileInView="show"
      initial="hidden"
      viewport={{ once: true }}
      className="py-28 lg:py-40 relative bg-[#473BF0] overflow-hidden"
    >
      <div className="container">
        <motion.p
          variants={variants.fadeInUp}
          className="uppercase text-center text-emerald-200 mb-7"
        >
          Testimonial
        </motion.p>

        {/* wrapper */}

        <div className="grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {testimonialsItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="space-y-5 bg-white p-10 rounded-xl"
            >
              <p className="text-xl">"{item.text}"</p>
              <div className="space-y-3">
                {/* content */}
                <div>
                  <h3 className="font-medium text-gray-900">{item.author}</h3>
                  <p>{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <img
        variants={variants.fadeIn}
        src="/images/shape-6.svg"
        alt="bg-shape"
        width={1642}
        height={635}
        className="absolute top-0 left-0 pointer-events-none"
      />
    </motion.section>
  );
};

export default Testimonials;
