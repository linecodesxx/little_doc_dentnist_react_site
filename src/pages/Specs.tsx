import { motion } from "framer-motion";
import SpecsCard from "../components/SpecsCard";
import "./Specs.css"
import kot1 from "../assets/images/kot1.jpg"
import kot2 from "../assets/images/kot2.jpg"


const Specs = () =>{

    return(
        <motion.main className="specs-main"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
        >
            <div className="specs-card-container">
                
                <SpecsCard specs_name="Кот Арбузян" description="хз че он тут забыл" image_url={kot1}/>
                <SpecsCard specs_name="Тест Тестовна" description="опять?" />
                <SpecsCard specs_name="Котенок Котенкович" description="Врач-котопевт" image_url={kot2}/>
                <SpecsCard specs_name="Котенок Котенкович" description="Врач-котопевт" image_url={kot2}/>
                <SpecsCard specs_name="Тест Тестовна" description="врач-тестировщик" />
                <SpecsCard specs_name="Кот Арбузян" description="хз че он тут забыл" image_url={kot1}/>
                <SpecsCard specs_name="Тест Тестовна" description="опять?" />
                <SpecsCard specs_name="Котенок Котенкович" description="Врач-котопевт" image_url={kot2}/>
                <SpecsCard specs_name="Котенок Котенкович" description="Врач-котопевт" image_url={kot2}/>
                <SpecsCard specs_name="Тест Тестовна" description="врач-тестировщик" />
            </div>
        </motion.main>
    )
}

export default Specs;
