import { useEffect, useState } from 'react';
import { StyledHeader as S } from "./Header.style";
import logo from "../../assets/headerLogo.svg";
import { useNavigate, useLocation } from "react-router-dom";
import { FormOverlay } from "../../Components/FormOverlay/FormOverlay";


export const Header: React.FC = () => {
  const [activeLink, setActiveLink] = useState<string>('');
  const navigate = useNavigate();
  const location = useLocation();
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleButtonClick = () => {
    setIsFormVisible(true);
  };

  const handleOverlayClick = (event: React.MouseEvent) => {
    // Проверяем, если клик был по оверлею, а не по форме
    if (event.target === event.currentTarget) {
      setIsFormVisible(false);
    }
  };

  

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  const handleHomeClick = () => {
    navigate("/");
  };

  const handleServiceClick = () => {
    navigate("/services");
  };

  const handleAboutClick = () => {
    navigate("/about");
  };

  // Логика определения, на главной ли странице
  const isHomePage = location.pathname === "/";

  // Установка стилей в зависимости от страницы
  const textColor = isHomePage ? "#fff" : "#202E42";
  const buttonTextColor = isHomePage ? "#fff" : "#fff";
  const buttonBackgroundColor = isHomePage ? "rgba(250, 250, 250, 0.0)" : "#202E42";
  const lineColor = isHomePage ? "#fff" : "#202E42"; // Цвет линии

  return (
    <>
      <S.HeaderContainer textColor={textColor}>
        <S.ContainerLogo>
          <S.HeaderLogo src={logo} onClick={handleHomeClick} 
          srcSet={logo}/>
          <S.HeaderLogoText onClick={handleHomeClick}>ELMARDI</S.HeaderLogoText>
        </S.ContainerLogo>
        <S.HeaderLine lineColor={lineColor} />
        <S.HeaderServices
          onClick={handleServiceClick}
          isActive={activeLink === '/services'}
        >
          Услуги
        </S.HeaderServices>
        <S.HeaderAbout
          onClick={handleAboutClick}
          isActive={activeLink === '/about'}
        >
          О компании
        </S.HeaderAbout>
        <S.HeaderNumber>+375 44 535-00-52</S.HeaderNumber>
        <S.HeaderButton
          textColor={buttonTextColor}
          bgColor={buttonBackgroundColor}
          onClick={handleButtonClick}
        >
          ЗАКАЗАТЬ ЗВОНОК
        </S.HeaderButton>
      </S.HeaderContainer>
      {isFormVisible && (
             <S.FormOverlay onClick={handleOverlayClick}>
        <FormOverlay />
        </S.FormOverlay>
      )}
    </>
  );
};
