import { StyledHeader as S } from "./Header.style";
import logo from '../../assets/logo.png';
import { useNavigate } from "react-router-dom";
  interface HeaderProps {
  textColor?: string; // Используем пропс для цвета текста
}

export const Header: React.FC<HeaderProps> = ({ textColor = 'black' }) => {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };
  const handleServiceClick = () => {
    navigate("/services");
  };
  
  return (
    <S.HeaderContainer textColor={textColor}>
      <S.HeaderLogo src={logo} onClick={handleHomeClick}/>
      <S.HeaderLine />
      <S.HeaderServices onClick={handleServiceClick}>Услуги</S.HeaderServices>
      <S.HeaderAbout>О комании</S.HeaderAbout>
      <S.HeaderNumber>+375 44 535-00-52</S.HeaderNumber>
      <S.HeaderButton>ЗАКАЗАТЬ ЗВОНОК</S.HeaderButton>
    </S.HeaderContainer>
  );
};
