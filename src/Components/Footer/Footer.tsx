import { StyledFooter as S } from "./Footer.styles";
import logo from "../../assets/footer/logoFooter.png";
import email from "../../assets/footer/email.svg";
import inst from "../../assets/footer/inst.svg";
import place from "../../assets/footer/place.svg";
import home from "../../assets/footer/home.svg";
export const Footer = () => {
  return (
    <S.Footer>
      <S.Container>
      <S.FooterContainer>
        <S.FooterLogo src={logo} />
        <S.FooterBlock>
          <S.FooterTitle>Услуги</S.FooterTitle>
          <S.FooterDescription>Таможенный представитель</S.FooterDescription>
          <S.FooterDescription>Документации</S.FooterDescription>
          <S.FooterDescription>Складские услуги</S.FooterDescription>
          <S.FooterDescription>Транспортные услуги</S.FooterDescription>
        </S.FooterBlock>

        <S.FooterBlock>
          <S.FooterTitle>Контакты</S.FooterTitle>
          <S.IconTextWrapper>
            <S.IconMail src={email}></S.IconMail>
            <S.FooterDescription>elmardirab@mail.ru</S.FooterDescription>
          </S.IconTextWrapper>

          <S.IconTextWrapper>
            <S.IconInstagram src={inst}></S.IconInstagram>
            <S.FooterDescription>@elmardi.by</S.FooterDescription>
          </S.IconTextWrapper>

          <S.IconTextWrapper>
            <S.IconPlace src={place}></S.IconPlace>
            <S.FooterDescription>
              Ивье, Гродненская область ул. 1 Мая 122г комн. 3
            </S.FooterDescription>
          </S.IconTextWrapper>
        </S.FooterBlock>

        <S.FooterBlock>
          <S.FooterTitle>О компании</S.FooterTitle>
          <S.FooterDescription>+375 44 535-00-52</S.FooterDescription>
          <S.FooterButton>ЗАКАЗАТЬ ЗВОНОК</S.FooterButton>
        </S.FooterBlock>
      </S.FooterContainer>

      <S.IconHome src={home}></S.IconHome>
      </S.Container>
    </S.Footer>
  );
};
