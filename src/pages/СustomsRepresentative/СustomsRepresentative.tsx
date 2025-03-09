import { StyledСustomsRepresentative as S } from "./СustomsRepresentative.styles";
import line from "../../assets/CustomerSection/line.svg";
import foto1 from "../../assets/CustomerSection/foto1.svg";
import email from "../../assets/about/inf-mail.svg";
import emailblue from "../../assets/footer/email.svg";
import foto2 from "../../assets/CustomerSection/foto2.svg";
import foto3 from "../../assets/CustomerSection/foto3.svg";
import logo from "../../assets/about/logo.svg";
import litleLogo from "../../assets/CustomerSection/logoLitle.svg";
import { useState } from "react";
import { BitrixForm } from "../../Components/BitrixComponent/Bitrix";

export const СustomsRepresentative = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleButtonClick = () => {
    setIsFormVisible(true);
  };

  return (
    <>
      <S.CustomSection>
        <S.CustomContainer>
          <S.AboutLogo src={logo}></S.AboutLogo>
          <S.AboutLittleLogo src={litleLogo}></S.AboutLittleLogo>
          <S.CustomTextContainer>
            <S.CustomerTitle>ТАМОЖЕННЫЙ ПРЕДСТАВИТЕЛЬ</S.CustomerTitle>
            <S.AboutDescription>
              Наша команда обеспечит профессиональное оформление юридическим
              лицам и физизическим лицам, таможенное оформление грузов и
              проведение таможенного досмотра. Доверьте нам заботу о вашем
              таможенном представительстве, и вы получите надежного партнера с
              опытом и качественным сервисом.
            </S.AboutDescription>
            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>
                Оформление юридических и физических лиц
              </S.LineTextDescription>
            </S.LineTextContainer>

            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>Таможенный досмтор</S.LineTextDescription>
            </S.LineTextContainer>
          </S.CustomTextContainer>
        </S.CustomContainer>
      </S.CustomSection>

      <S.CustomSectionBack>
        <S.CustomTitle>ОФОРМЛЕНИЕ ФИЗИЧЕСКИХ ЛИЦ</S.CustomTitle>
        <S.CustomContainer>
          <S.CustomImage src={foto1}></S.CustomImage>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Все необходимые документы можно отправить на нашу электронную
              почту. Также вы можете проконсультироваться с нашим специалистом
              по кнопке ниже.
            </S.CustomBackDescription>
            <S.CustomBackDescription>
              Наша компания специализируется на работе с отправлениями
              физических лиц и гарантирует быстрое прохождение таможенных
              процедур.
            </S.CustomBackDescription>
            <S.CustomContainerIcon>
              <S.CustomerButton onClick={handleButtonClick}>
                КОНСУЛЬТАЦИЯ
              </S.CustomerButton>
              {isFormVisible && (
                <BitrixForm
                  isVisible={isFormVisible}
                  onClose={() => setIsFormVisible(false)}
                />
              )}

              <S.WrapperIcon>
                <S.AboutBlockIcon src={email}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockDescription>
                    taim-plus@tut.by
                  </S.AboutBlockDescription>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
            </S.CustomContainerIcon>
          </S.CustomTextContainer>
        </S.CustomContainer>
      </S.CustomSectionBack>

      <S.CustomSectionBackWhite>
        <S.CustomTitle>ТАМОЖЕННОЕ ОФОРМЛЕНИЕ</S.CustomTitle>
        <S.CustomContainer>
          <S.AboutBlockIconEmailblue></S.AboutBlockIconEmailblue>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Таможенное оформление – это процедура по проверке и утверждению
              государством товаров, предназначенных для экспорта/импорта. Для
              избежания потерь и проблем рекомендуется доверить таможенное
              оформление профессионалам. Мы будем рады помочь вам с решением
              всех вопросов!
            </S.CustomBackDescription>
            <S.CustomContainerIcon>
              <S.CustomerButtonWhite onClick={handleButtonClick}>
                КОНСУЛЬТАЦИЯ
              </S.CustomerButtonWhite>
              {isFormVisible && (
                <BitrixForm
                  isVisible={isFormVisible}
                  onClose={() => setIsFormVisible(false)}
                />
              )}
              <S.WrapperIcon>
                <S.AboutBlockIcon src={emailblue}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockDescription>
                    taim-plus@tut.by
                  </S.AboutBlockDescription>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
            </S.CustomContainerIcon>
          </S.CustomTextContainer>
          <S.CustomImageTwo src={foto2}></S.CustomImageTwo>
        </S.CustomContainer>
      </S.CustomSectionBackWhite>

      <S.CustomSectionBack>
        <S.CustomTitle>ТАМОЖЕННЫЙ ДОСМОТР</S.CustomTitle>
        <S.CustomContainer>
          <S.CustomImage src={foto3}></S.CustomImage>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Таможенный досмотр – основная форма таможенного контроля, при
              которой проверяются товары, пересекающие таможенную границу.
            </S.CustomBackDescription>
            <S.CustomBackDescriptionPunkt>
              Мы предлагаем:
            </S.CustomBackDescriptionPunkt>
            <S.CustomBackDescriptionPunkt>
              • Быстрое реагирование;
            </S.CustomBackDescriptionPunkt>
            <S.CustomBackDescriptionPunkt>
              • Минимальное вовлечение клиента;
            </S.CustomBackDescriptionPunkt>
            <S.CustomBackDescriptionPunkt>
              • Открытый диалог с таможенными органами.
            </S.CustomBackDescriptionPunkt>
            <S.CustomContainerIcon>
              <S.CustomerButton onClick={handleButtonClick}>
                КОНСУЛЬТАЦИЯ
              </S.CustomerButton>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={email}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockDescription>
                    taim-plus@tut.by
                  </S.AboutBlockDescription>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
            </S.CustomContainerIcon>
          </S.CustomTextContainer>
        </S.CustomContainer>
        {isFormVisible && (
          <BitrixForm
            isVisible={isFormVisible}
            onClose={() => setIsFormVisible(false)}
          />
        )}
      </S.CustomSectionBack>
    </>
  );
};
