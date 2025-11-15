"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function PowerRuleSimple() {
  const [animate, setAnimate] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center p-10 gap-10">

      {!animate && (
        <div className="text-6xl font-semibold text-green-600 flex items-start">
          <span>x</span>
          <span className="text-3xl ml-1">n</span>
        </div>
      )}

      {animate && (
        <div className="text-6xl font-semibold flex items-center">

          <motion.span
            className="text-red-600 mr-2"
            initial={{ y: -40, x: 40, opacity: 0 }}
            animate={{ y: 0, x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            n
          </motion.span>

          <span className="text-red-600">x</span>

          <motion.span
            className="text-3xl text-red-600 ml-1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: -10 }}
            transition={{ delay: 1, duration: 1 }}
          >
            n - 1
          </motion.span>

        </div>
      )}

      <button
        onClick={() => {
          setAnimate(true);

          setTimeout(() => {
            setAnimate(false);
          }, 3000);
        }}
        className="bg-green-500 text-white px-6 py-3 rounded-xl text-xl font-semibold hover:bg-green-600"
      >
        Animate Power Rule
      </button>
    </div>
  );
}
