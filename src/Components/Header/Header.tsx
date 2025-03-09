import { useEffect, useState } from "react";
import { StyledHeader as S } from "./Header.style";
import logoWhite from "../../assets/headerLogo.svg";
import logoBlue from "../../assets/headerLogoBlue.svg";
import { useNavigate, useLocation } from "react-router-dom";
import { BitrixForm } from "../BitrixComponent/Bitrix";

export const Header: React.FC = () => {
  const [activeLink, setActiveLink] = useState<string>("");
  const navigate = useNavigate();
  const location = useLocation();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentLogo, setCurrentLogo] = useState(logoWhite);
  const isHomePage = location.pathname === "/";
  const textColor = isHomePage ? "#fff" : "#202E42";
  const buttonTextColor = isHomePage ? "#fff" : "#fff";
  const buttonBackgroundColor = isHomePage
    ? "rgba(250, 250, 250, 0.0)"
    : "#202E42";
  const lineColor = isHomePage ? "#fff" : "#202E42";

  const handleButtonClick = () => {
    setIsFormVisible(true);
  };

  useEffect(() => {
    setActiveLink(location.pathname);
    if (location.pathname === "/") {
      setCurrentLogo(logoWhite);
    } else {
      setCurrentLogo(logoBlue);
    }
  }, [location.pathname]);

  const handleServiceClick = () => {
    navigate("/services");
  };

  const handleAboutClick = () => {
    navigate("/about");
  };

  return (
    <>
      <S.HeaderContainer $textColor={textColor}>
        <S.ContainerLogo>
          <S.HeaderLogo src={currentLogo} onClick={() => navigate("/")} />
          <S.HeaderLogoText onClick={() => navigate("/")}>
            ELMARDI
          </S.HeaderLogoText>
        </S.ContainerLogo>
        <S.HeaderLine $lineColor={lineColor} />
        <S.HeaderServices
          onClick={handleServiceClick}
          $isActive={activeLink === "/services"}
        >
          Услуги
        </S.HeaderServices>
        <S.HeaderAbout
          onClick={handleAboutClick}
          $isActive={activeLink === "/about"}
        >
          О компании
        </S.HeaderAbout>
        <S.HeaderNumber>+375 44 535-00-52</S.HeaderNumber>
        <S.HeaderButton
          $textColor={buttonTextColor}
          $bgColor={buttonBackgroundColor}
          onClick={handleButtonClick}
        >
          ЗАКАЗАТЬ ЗВОНОК
        </S.HeaderButton>
      </S.HeaderContainer>
      {isFormVisible && (
        <BitrixForm
          isVisible={isFormVisible}
          onClose={() => setIsFormVisible(false)}
        />
      )}
    </>
  );
};
