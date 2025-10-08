import React from "react";
import { footerItems, socialProfilesIcons } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Footer = () => {
  return (
    <section className="pt-20 lg:pt-24 pb-10 bg-[#161C2D]">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container  text-gray-400 divide-y divide-gray-800"
      >
        {/* Cta */}
        <div className="pb-20">
          <div className="container grid gap-6 lg:grid-cols-[1fr_0.4fr] lg:items-center">
            {/* content */}
            <div className="space-y-2.5">
              <motion.h2 variants={variants.fadeInUp} className="text-white">
                Let’s bring your next project to life.
              </motion.h2>
              <motion.p variants={variants.fadeInUp}>
                Launch your landing page faster using customizable blocks—zero
                coding, endless possibilities.
              </motion.p>
            </div>
            {/* btn */}
            <motion.button
              variants={variants.fadeInUp}
              className="primary-btn max-w-max lg:ml-auto"
            >
              <a href="#">Launch Your Project</a>
            </motion.button>
          </div>
        </div>
        <footer className="mt-10">
          {/* Footer top */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.8fr_0.7fr]  gap-5 lg:gap-10">
            <div className="space-y-3">
              <motion.p
                variants={variants.fadeInUp}
                className="text-2xl font-semibold text-gray-50 block"
              >
                Acentiq
              </motion.p>
              <motion.p variants={variants.fadeInUp}>
                With ready-to-use blocks, building your next landing page is
                quick, simple, and code-free.
              </motion.p>
              {/* social profiles */}
              <div className="flex items-center gap-2">
                {socialProfilesIcons.map((icon) => (
                  <motion.a
                    variants={variants.fadeInUp}
                    href="#"
                    className="hover:text-cyan-700 transition-colors"
                    key={icon.id}
                  >
                    <icon.icon />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* List */}
            {footerItems.map((item) => (
              <motion.div
                variants={variants.fadeInUp}
                key={item.id}
                className="space-y-2"
              >
                <p className="text-white text-lg">{item.title}</p>
                <ul className="space-y-1.5">
                  {item.links.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="hover:underline hover:text-gray-100 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Footer bottom */}
          <motion.p variants={variants.fadeIn} className="mt-12 ltr:mt-18">
            &copy;Acentiq {new Date().getFullYear()} AllRights Reserviced .
          </motion.p>
        </footer>
      </motion.div>
    </section>
  );
};

export default Footer;
