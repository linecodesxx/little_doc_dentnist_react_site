import "./Home.css";
import "../components/Buttons.css";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="home-wrapper"
      onAnimationComplete={(definition) => {
        if (definition === "exit") {
          document.documentElement.style.overflow = "";
        }
      }}
    >
      <div className="home-content">
        {/* Левая часть */}
        <div className="clinic-intro">
          <h1>
            <strong>Стоматологическая клиника Little Doctor</strong> в Тольятти
          </h1>
          <p>Ждём Вас в новой и современной клинике</p>

          <ul className="clinic-services">
            <li>— Профессиональная чистка</li>
            <li>— Лечение кариеса</li>
            <li>— Эстетическая стоматология</li>
            <li>— Детский приём</li>
          </ul>

          <button className="cons_button">Записаться на консультацию</button>
        </div>

        {/* Правая часть */}
        <div className="clinic-photo">
          <img src="/doctor-girl.png" alt="Фото врача" />
        </div>
      </div>
    </motion.main>
  );
};

export default Home;
