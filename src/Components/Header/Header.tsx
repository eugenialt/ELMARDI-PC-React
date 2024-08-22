import { useEffect, useState } from 'react';
import { StyledHeader as S } from "./Header.style";
import logo from "../../assets/headerLogo.svg";
import { useNavigate, useLocation } from "react-router-dom";

export const Header: React.FC = () => {
  const [activeLink, setActiveLink] = useState<string>('');
  const navigate = useNavigate();
  const location = useLocation();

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
  const buttonTextColor = isHomePage ? "#202E42" : "#fff";
  const buttonBackgroundColor = isHomePage ? "#fff" : "#202E42";
  const lineColor = isHomePage ? "#fff" : "#202E42"; // Цвет линии

  return (
    <>
      <S.HeaderContainer textColor={textColor}>
        <S.ContainerLogo>
          <S.HeaderLogo src={logo} onClick={handleHomeClick} />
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
        >
          ЗАКАЗАТЬ ЗВОНОК
        </S.HeaderButton>
      </S.HeaderContainer>
    </>
  );
};
