import { StyledSlideBar as S } from "./SlideBar.styles";
import side1 from "../../assets/slide-1.svg";
import side2 from "../../assets/slide-2.svg";
import side3 from "../../assets/slide-3.svg";
import { useState } from "react";

export const SlideBar = () => {

    const images = [side1, side2, side3];
  const [currentIndex, setCurrentIndex] = useState(0);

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
  return (
    <S.SlideBarContainer>
      <S.SlideBarWrapper>
        <S.SlideLine></S.SlideLine>
        <S.SlideBarTitle>Наши услуги</S.SlideBarTitle>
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
        <S.SlidebarImageTitle>Title</S.SlidebarImageTitle>
      </S.SlidebarImageContainer>
      <S.Button>ПОДРОБНЕЕ</S.Button>
    </S.SlideBarContainer>
  );
};
