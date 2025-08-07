import "./SpecsCard.css";
import img1 from "../assets/images/blank-user.jpg";


interface SpecsCardPeople{
    specs_name:string,
    description: string,
    image_url?: string 
}



const SpecsCard = ({specs_name, description, image_url}: SpecsCardPeople) => {
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * 30; // наклон по Y
        const rotateY = ((x - centerX) / centerX) * -30; // наклон по X (отрицательно!)

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const resetCard = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const card = e.currentTarget;
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
};
    
    if (image_url == null)
        image_url = img1;
    return(
        <div 
        className="specs-card"
        onMouseMove={(e) => handleMouseMove(e)}
        onMouseLeave={(e) => resetCard(e)}>
            <img className="card-photo" src={image_url}>
                
            </img>

            <p className="card-name">
                {specs_name}
            </p>
                <br/>
            <p className="card-description">
                {description}
            </p>
        </div>
    )
}

export default SpecsCard;