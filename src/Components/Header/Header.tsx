import { useEffect, useState } from 'react';
import { StyledHeader as S } from "./Header.style";
import logo from "../../assets/headerLogo.svg";
import { useNavigate, useLocation } from "react-router-dom";
interface HeaderProps {
  textColor?: string;
}

export const Header: React.FC<HeaderProps> = ({ textColor = "black" }) => {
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

  
  

  return (
    <>
      <S.HeaderContainer textColor={textColor}>
        <S.ContainerLogo>
        <S.HeaderLogo src={logo} onClick={handleHomeClick} />
        <S.HeaderLogoText onClick={handleHomeClick}>ELMARDI</S.HeaderLogoText>
        </S.ContainerLogo>
        <S.HeaderLine />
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
        <S.HeaderButton>ЗАКАЗАТЬ ЗВОНОК</S.HeaderButton>
      </S.HeaderContainer>
    </>
  );
};
