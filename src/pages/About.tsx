import { motion } from "framer-motion";
import Gallery from "../components/Gallery";
import "./About.css";

const About = () =>{
    return (
        <motion.main
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="about-main"
            onAnimationComplete={(definition) => {
                if (definition === "exit") {
                    // Явный сброс стилей при необходимости
                    document.documentElement.style.overflow = "";
                        }
                    }
                }
        >


            <h1>Наша клиника</h1>

            <div className="gallery-container">
                <Gallery></Gallery>
            </div>
        </motion.main>
    
    )
}

export default About;