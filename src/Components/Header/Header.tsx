import { useEffect, useState } from 'react';
import { StyledHeader as S } from "./Header.style";
import logo from "../../assets/headerLogo.svg";
import { useNavigate, useLocation } from "react-router-dom";
import menu from "../../assets/menu.svg";

interface HeaderProps {
  textColor?: string;
}

export const Header: React.FC<HeaderProps> = ({ textColor = "black" }) => {
  const [activeLink, setActiveLink] = useState<string>('');
  const navigate = useNavigate();
  const location = useLocation();
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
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

  const handleToCustomer = () => {
    navigate("/customer");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleToDocumentation = () => {
    navigate("/documentation");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  
  const handleHWarehouseClick = () => {
    navigate("/warehouseservices");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleHTransportClick = () => {
    navigate("/transportservices");
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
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

      <S.HeaderMenu>
        <S.HeaderMenuButton onClick={toggleMenu}>
          <S.IconMenu src={menu} ></S.IconMenu>
        </S.HeaderMenuButton>
        <S.HeaderDropdown isVisible={menuVisible}>
          <S.MenuTitle>Меню</S.MenuTitle>
          <S.HeaderDropdownItem onClick={handleServiceClick}>Услуги</S.HeaderDropdownItem>
          <S.FooterDescription onClick={handleToCustomer}>Таможенный представитель</S.FooterDescription>
          <S.FooterDescription onClick={handleToDocumentation}>Документации</S.FooterDescription>
          <S.FooterDescription onClick={handleHWarehouseClick}>Складские услуги</S.FooterDescription>
          <S.FooterDescription onClick={handleHTransportClick}>Транспортные услуги</S.FooterDescription>
          <S.HeaderDropdownItem onClick={handleAboutClick}>О компании</S.HeaderDropdownItem>
        </S.HeaderDropdown>
      </S.HeaderMenu>
    </>
  );
};
