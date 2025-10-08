import React from "react";
import { servicesItems } from "../constant/data";
import Title from "./Title";
import { RiArrowRightLongLine } from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Services = () => {
  return (
    <section className="section" id="services">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <Title
          subtitle="Our services"
          title="Helping you grow with services designed just for you."
          classes="lg:text-center lg:mx-auto"
        />

        {/* Card wrapper */}
        <div className="mt-10 lg:mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {servicesItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="bg-emerald-500 px-6 py-16 rounded-xl services-card"
            >
              {/* icon */}
              <div className="max-w-max mx-auto">
                <img
                  src={item.icon}
                  alt="icon"
                  width={item.width}
                  height={item.height}
                />
              </div>

              {/* Content */}
              <div className="text-center mt-5 lg:mt-8">
                <h3>{item.title}</h3>
                <p className="max-w-[300px] mx-auto mt-3 text-neutral-200">
                  {item.text}
                </p>
                <a
                  href="#"
                  className="mt-10 text-white font-semibold  flex items-center justify-center gap-1.5 text-lg hover:underline max-w-max mx-auto"
                >
                  Learn more
                  <span>
                    <RiArrowRightLongLine />
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
