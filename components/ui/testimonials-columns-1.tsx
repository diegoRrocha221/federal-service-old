import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

interface TestimonialsColumnProps {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}

export const TestimonialsColumn = (props: TestimonialsColumnProps) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, listIndex) => (
          <React.Fragment key={listIndex}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <div
                className="p-8 rounded-sm bg-neutral-900 border border-neutral-800 shadow-sm hover:border-gold-500/50 transition-colors max-w-xs w-full"
                key={`${listIndex}-${i}`}
              >
                <div className="text-neutral-300 leading-relaxed text-sm italic">"{text}"</div>
                <div className="flex items-center gap-3 mt-6 border-t border-neutral-800 pt-4">
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover border border-neutral-700"
                  />
                  <div className="flex flex-col">
                    <div className="font-bold text-white text-sm tracking-tight leading-5">
                      {name}
                    </div>
                    <div className="text-xs text-gold-500 font-medium leading-5 opacity-90 tracking-tight">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};