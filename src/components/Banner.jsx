import { useEffect, useState } from "react";
import "./Banner.css";

//desktop
import banner1 from "../assets/Virtual.gif";
import banner2 from "../assets/Virtual2.gif";

//mobile
import banner1Mobile from "../assets/1.gif";
import banner2Mobile from "../assets/2.gif";

const Banner = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Listas de imagens
  const desktopImages = [banner1, banner2];
  const mobileImages = [banner1Mobile, banner2Mobile];

  // Atualiza tipo de dispositivo
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Troca automática com efeito de fade
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // inicia fade-out
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % desktopImages.length); // troca imagem
        setFade(true); // volta fade-in
      }, 500); // tempo do fade-out
    }, 5000); // troca a cada 5 segundos

    return () => clearInterval(interval);
  }, [desktopImages.length]);

  const currentImages = isMobile ? mobileImages : desktopImages;

  return (
    <div className="banner-container">
      <img
        src={currentImages[index]}
        alt={`Banner ${index + 1}`}
        className={`banner-img ${fade ? "fade-in" : "fade-out"}`}
      />
    </div>
  );
};

export default Banner;
