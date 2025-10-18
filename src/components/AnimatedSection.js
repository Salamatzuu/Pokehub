import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedSection({ children, className = "", ...props }) {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, threshold: 0.18 });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}