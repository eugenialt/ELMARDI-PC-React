import { StyledHeader as S } from "./Header.style";
import logo from '../../assets/logo.png';
export const Header = () => {
  return (
    <S.HeaderSection>
    <S.HeaderContainer>
      <S.HeaderLogo src={logo} />
      <S.HeaderLine />
      <S.HeaderServices>Услуги</S.HeaderServices>
      <S.HeaderAbout>О комании</S.HeaderAbout>
      <S.HeaderNumber>+375 44 535-00-52</S.HeaderNumber>
      <S.HeaderButton>ЗАКАЗАТЬ ЗВОНОК</S.HeaderButton>
    </S.HeaderContainer>
    </S.HeaderSection>
  );
};
