import { StyledСustomsRepresentative as S } from "../СustomsRepresentative/СustomsRepresentative.styles";
import logo from "../../assets/about/logo.svg";
import foto1 from "../../assets/Transport/foto2.svg";
import email from "../../assets/about/inf-mail.svg";
import litleLogo from "../../assets/CustomerSection/logoLitle.svg";
import { useState } from "react";
import { BitrixForm } from "../../Components/BitrixComponent/Bitrix";

export const TransportServices = () => {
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
            <S.CustomerTitle>ТРАНСПОРТНЫЕ УСЛУГИ </S.CustomerTitle>
            <S.AboutDescription>
              За долгие годы работы в сфере международных перевозок, наша
              компания наработала неоценимый опыт и репутацию на рынке как
              надежного и честного партнера в этой сфере. Нам доверяют как
              владельцы грузов, так и владельцы транспортно-экспедиционных
              компаний не только в Республике Беларусь, но и в других странах.
            </S.AboutDescription>
          </S.CustomTextContainer>
        </S.CustomContainer>
      </S.CustomSection>

      <S.CustomSectionBack>
        <S.CustomContainer>
          <S.CustomImageTwo src={foto1}></S.CustomImageTwo>
          <S.AboutBlockIconTransport></S.AboutBlockIconTransport>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Мы готовы принять Вашу заявку в удобном для Вас виде и формате
              данных.
            </S.CustomBackDescription>
            <S.CustomBackDescription>
              — Мы организуем доставку Вашего груза до места погрузки/разгрузки
              по наиболее оптимальному маршруту.
            </S.CustomBackDescription>
            <S.CustomBackDescription>
              — По мере необходимости машины могут сопровождаться нашими
              специалистами по погрузочно-разгрузочным работам.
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
