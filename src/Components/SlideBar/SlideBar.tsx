import { useEffect, useState } from "react";
import { StyledSlideBar as S } from "./SlideBar.styles";
import side1 from "../../assets/slide-1.svg";
import side2 from "../../assets/slide-2.svg";
import side3 from "../../assets/slide-3.svg";
import img1 from "../../assets/home/img1.svg";
import img2 from "../../assets/home/img2.svg";
import img3 from "../../assets/home/img3.svg";
import img4 from "../../assets/home/img4.svg";
import side4 from "../../assets/home/slide4.svg";
import { useNavigate } from "react-router-dom";

export const SlideBar = () => {
  const [, setIsSmallScreen] = useState(window.innerWidth <= 1024);
  const [images, setImages] = useState([side1, side2, side3, side4]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      const smallScreen = window.innerWidth <= 1024;
      setIsSmallScreen(smallScreen);
      setImages(smallScreen ? [img1, img2, img3, img4] : [side1, side2, side3, side4]);
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleImageClick = (direction: any) => {
    if (direction === 'left') {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    } else {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const handleServiceClick = () => {
    navigate("/services");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <S.SlideBarContainer>
      <S.SlideBarWrapper>
        <S.SlideLine></S.SlideLine>
        <S.SlideBarTitle>НАШИ УСЛУГИ</S.SlideBarTitle>
        <S.SlideLine></S.SlideLine>
      </S.SlideBarWrapper>

      <S.SlidebarImageContainer>
        <S.SlidebarImage
          src={images[currentIndex]}
          onClick={(e) => {
            const target = e.target as HTMLImageElement;
            const { offsetX } = e.nativeEvent;
            const { offsetWidth } = target;
            if (offsetX < offsetWidth / 2) {
              handleImageClick('left');
            } else {
              handleImageClick('right');
            }
          }}
        />
        
      </S.SlidebarImageContainer>
      <S.Button onClick={handleServiceClick}>ПОДРОБНЕЕ</S.Button>
    </S.SlideBarContainer>
  );
};
