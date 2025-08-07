import { useState } from "react";
import { motion } from "framer-motion";
import "./Gallery.css";

import img1 from "../assets/images/image1.jpg";
import img2 from "../assets/images/image2.jpg";
import img3 from "../assets/images/image3.jpg";
import img4 from "../assets/images/image4.jpg";
import img5 from "../assets/images/image5.jpg";
import img6 from "../assets/images/image6.jpg";
import img7 from "../assets/images/image7.jpg";
import img8 from "../assets/images/image8.jpg";

const images = [img1,img2,img3,img4,img5,img6,img7,img8]

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return(
        <div className="gallery-grid">
            {images.map((img, idx) => (
                <img
                key={idx}
                src={img}
                alt={`Gallery ${idx}`}
                className="gallery-image"
                onClick={() => setSelectedImage(img)}
                />
            ))}

            {selectedImage && (
                <div
                className="modal"
                onClick={() => setSelectedImage(null)}
                >
                <motion.img
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.8 }}
                    src={selectedImage}
                    alt="Full view"
                    className="modal-image"
            />
        </div>
            )}
        </div>
    )
}

export default Gallery;