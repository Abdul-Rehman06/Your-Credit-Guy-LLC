import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { publicAssetUrl } from "@/lib/publicAssetUrl";

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-brand-dark flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="overflow-hidden mb-8">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center gap-4"
        >
          <img src={publicAssetUrl("logo.png")} alt="Your Credit Guy" className="h-20 w-auto" />
        </motion.div>
      </div>
      
      <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brand-blue"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <div className="mt-4 text-white/50 font-mono text-sm">
        {progress}%
      </div>
    </motion.div>
  );
};
