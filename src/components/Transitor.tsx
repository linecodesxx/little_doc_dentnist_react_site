import { motion } from "framer-motion";

const Transitor = ({ children }) => {
  return (
    <motion.main
      
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0}}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {children}
    </motion.main>
  );
};

export default Transitor;