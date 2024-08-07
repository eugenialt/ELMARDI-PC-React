import { StyledHeader as S } from "./Header.style";
import logo from "../../assets/headerLogo.svg";
import { useNavigate } from "react-router-dom";
interface HeaderProps {
  textColor?: string;
}

export const Header: React.FC<HeaderProps> = ({ textColor = "black" }) => {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };
  const handleServiceClick = () => {
    navigate("/services");
  };

  return (
    <S.HeaderContainer textColor={textColor}>
      <S.HeaderLogo src={logo} onClick={handleHomeClick} />
      <S.HeaderLogoText onClick={handleHomeClick}>ELMARDI</S.HeaderLogoText>
      <S.HeaderLine />
      <S.HeaderServices onClick={handleServiceClick}>Услуги</S.HeaderServices>
      <S.HeaderAbout>О комании</S.HeaderAbout>
      <S.HeaderNumber>+375 44 535-00-52</S.HeaderNumber>
      <S.HeaderButton>ЗАКАЗАТЬ ЗВОНОК</S.HeaderButton>
    </S.HeaderContainer>
  );
};
