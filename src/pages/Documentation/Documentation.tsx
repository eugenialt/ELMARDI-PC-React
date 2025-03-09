import { StyledСustomsRepresentative as S } from "../СustomsRepresentative/СustomsRepresentative.styles";
import logo from "../../assets/about/logo.svg";
import line from "../../assets/CustomerSection/line.svg";
import foto1 from "../../assets/DocumentsPage/foto1.svg";
import email from "../../assets/about/inf-mail.svg";
import emailblue from "../../assets/footer/email.svg";
import foto2 from "../../assets/DocumentsPage/foto2.svg";
import foto3 from "../../assets/DocumentsPage/foto3.svg";
import foto4 from "../../assets/DocumentsPage/foto4.svg";
import litleLogo from "../../assets/CustomerSection/logoLitle.svg";
import { useState } from "react";
import { BitrixForm } from "../../Components/BitrixComponent/Bitrix";

export const Documentation = () => {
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
            <S.CustomerTitle>ДОКУМЕНТАЦИИ</S.CustomerTitle>
            <S.AboutDescription>
              Наш персонал готов оказать вам помощь во всех вопросах, связанных
              с таможенными процедурами, чтобы обеспечить эффективное и
              безопасное перемещение вашего груза через границу.
            </S.AboutDescription>
            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>Сертификация</S.LineTextDescription>
            </S.LineTextContainer>

            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>Аутсорсинг ВЭД</S.LineTextDescription>
            </S.LineTextContainer>

            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>Утилизационный сбор</S.LineTextDescription>
            </S.LineTextContainer>

            <S.LineTextContainer>
              <S.Line src={line}></S.Line>
              <S.LineTextDescription>
                Статистическое декларирование
              </S.LineTextDescription>
            </S.LineTextContainer>
          </S.CustomTextContainer>
        </S.CustomContainer>
      </S.CustomSection>

      <S.CustomSectionBack>
        <S.CustomTitle>СЕРТИФИКАЦИЯ</S.CustomTitle>
        <S.CustomContainer>
          <S.CustomImage src={foto1}></S.CustomImage>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Добровольная сертификация в РБ становится все более популярной.
              Компании, прошедшие эту процедуру, получают значительные
              преимущества перед конкурентами, так как потребители больше
              доверяют товарам с документированным соответствием высоким
              стандартам.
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
        <S.CustomTitle>АУТСОРСИНГ ВЭД</S.CustomTitle>
        <S.AboutBlockIconEmailDock></S.AboutBlockIconEmailDock>
        <S.CustomContainer>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Аутсорсинг ВЭД позволяет компаниям сосредоточиться на основной
              деятельности, а специалисты по ВЭД берут на себя работу по
              таможенному оформлению, логистике, подготовке документов и другим
              аспектам внешнеэкономической деятельности.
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
        <S.CustomTitle>УТИЛИЗАЦИОННЫЙ СБОРР</S.CustomTitle>
        <S.CustomContainer>
          <S.CustomImage src={foto3}></S.CustomImage>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Утилизационный сбор действует в Республике Беларусь с 1 марта 2014
              года, был введен Указом Президента РБ от 04 февраля 2014 года №64
              . После того, как гражданин или юридическое лицо, привез
              транспортное средство, до того как он поставит его на учет нужно в
              обязательном порядке уплатить утилизационный сбор и провести
              оформление всех необходимых документов в таможенных органах.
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
        <S.CustomTitle>СТАТИСТИЧЕСКОЕ ДЕКЛАРИРОВАНИЕ</S.CustomTitle>
        <S.CustomContainer>
          <S.CustomImagelittle src={foto4}></S.CustomImagelittle>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Статистическая декларация составляется и предоставляется в
              таможенный орган исключительно в электронном виде. Регистрация
              производится благодаря специальным программам и техническим
              средствам.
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
          <S.CustomImageLast src={foto4}></S.CustomImageLast>
        </S.CustomContainer>
        {isFormVisible && (
          <BitrixForm
            isVisible={isFormVisible}
            onClose={() => setIsFormVisible(false)}
          />
        )}
      </S.CustomSectionBackWhite>
    </>
  );
};
