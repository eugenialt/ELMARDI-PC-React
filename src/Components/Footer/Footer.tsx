import { StyledFooter as S } from "./Footer.styles";
import logo from "../../assets/footer/logoFooter.png";
import email from "../../assets/footer/email.svg";
import inst from "../../assets/footer/inst.svg";
import place from "../../assets/footer/place.svg";
import home from "../../assets/footer/home.svg";
import { useNavigate } from "react-router";
import { FormOverlay } from "../../Components/FormOverlay/FormOverlay";
import { useState } from "react";
// import LS from "../../assets/LS/LS.svg";
export const Footer = () => {
  const navigate = useNavigate();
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

  const handleHomeClick = () => {
    navigate("/"); // Переключение на домашнюю страницу
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleToCustomer = () => {
    navigate("/customer");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleToDocumentation = () => {
    navigate("/documentation");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleHWarehouseClick = () => {
    navigate("/warehouseservices");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleHTransportClick = () => {
    navigate("/transportservices");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <S.Footer>
      <S.Container>
        <S.FooterContainer>
          <S.ContainerLogo>
            <S.FooterLogo onClick={handleHomeClick} src={logo} />
            <S.TextToLogo>ELMARDI</S.TextToLogo>
          </S.ContainerLogo>
          <S.FooterBlock>
            <S.FooterTitle>Услуги</S.FooterTitle>
            <S.FooterDescription onClick={handleToCustomer}>
              Таможенный представитель
            </S.FooterDescription>
            <S.FooterDescription onClick={handleToDocumentation}>
              Документации
            </S.FooterDescription>
            <S.FooterDescription onClick={handleHWarehouseClick}>
              Складские услуги
            </S.FooterDescription>
            <S.FooterDescription onClick={handleHTransportClick}>
              Транспортные услуги
            </S.FooterDescription>
          </S.FooterBlock>

          <S.FooterBlock>
            <S.FooterTitle>Контакты</S.FooterTitle>
            <S.IconTextWrapper>
              <S.IconMail src={email}></S.IconMail>
              <S.FooterDescription>elmardirab@mail.ru</S.FooterDescription>
            </S.IconTextWrapper>

            <S.IconTextWrapper>
              <S.IconInstagram src={inst}></S.IconInstagram>
              <S.FooterDescription>
                
                <S.LinkToInst
                  href="https://www.instagram.com/elmardi.by"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @elmardi.by
                </S.LinkToInst>
              </S.FooterDescription>
            </S.IconTextWrapper>

            <S.IconTextWrapper>
              <S.IconPlace src={place}></S.IconPlace>
              <S.ContainerFooterDescription>
                <S.FooterDescriptionLocal>
                  Ивье, Гродненская область ул. 1 Мая 122г комн. 3
                </S.FooterDescriptionLocal>
              </S.ContainerFooterDescription>
            </S.IconTextWrapper>
          </S.FooterBlock>

          <S.FooterBlock>
            <S.FooterTitle>О компании</S.FooterTitle>
            <S.FooterDescription>+375 44 535-00-52</S.FooterDescription>
            <S.FooterButton onClick={handleButtonClick}>
              ЗАКАЗАТЬ ЗВОНОК
            </S.FooterButton>
          </S.FooterBlock>
          <S.IconHome onClick={handleHomeClick} src={home}></S.IconHome>
        </S.FooterContainer>
      </S.Container>
      {isFormVisible && (
        <S.FormOverlay onClick={handleOverlayClick}>
          <FormOverlay />
        </S.FormOverlay>
      )}
      <S.FooterFlexContainer>
        {/* <S.ImageLS src={LS}></S.ImageLS> */}
        <S.FooterTextContainer>© made by Lensi Studio</S.FooterTextContainer>
      </S.FooterFlexContainer>
    </S.Footer>
  );
};
