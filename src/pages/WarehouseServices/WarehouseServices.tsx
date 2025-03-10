import { StyledСustomsRepresentative as S } from "../СustomsRepresentative/СustomsRepresentative.styles";
import logo from "../../assets/about/logo.svg";
import foto1 from "../../assets/Warehouse/foto1.svg";
import email from "../../assets/about/inf-mail.svg";
import litleLogo from "../../assets/CustomerSection/logoLitle.svg";
import { useState, useEffect } from "react";
import { BitrixForm } from "../../Components/BitrixComponent/Bitrix";

export const WarehouseServices = () => {
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"; // Отключаем авто-скролл
    }
  
    const scrollToTop = () => {
      window.scrollTo(0, 0);
    };
  
    // Ждем окончания загрузки всей страницы перед скроллом
    setTimeout(scrollToTop, 200);
  
    // Добавляем обработчик при изменении видимости страницы
    document.addEventListener("visibilitychange", scrollToTop);
  
    return () => {
      document.removeEventListener("visibilitychange", scrollToTop);
    };
  }, []);  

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
            <S.CustomerTitle>СКЛАДСКИЕ УСЛУГИ</S.CustomerTitle>
            <S.AboutDescription>
              Большинство компаний сталкиваются с отсутствием места для хранения
              товара и мы предлагаем Вам услуги по складскому хранению Вашего
              товара. Наши клиенты могут не беспокоиться за целостность своих
              вещей. Мы готовы принять как грузы различных компаний, так и
              личные вещи и готовы рассматривать каждый, отдельно взятый вопрос,
              в индивидуальном порядке. Наши услуги будут удобны тем, кому не
              нужны большие складские помещения для размещения своих товаров.
            </S.AboutDescription>
          </S.CustomTextContainer>
        </S.CustomContainer>
      </S.CustomSection>

      <S.CustomSectionBack>
        <S.CustomContainer>
          <S.CustomImage src={foto1}></S.CustomImage>
          <S.CustomTextContainer>
            <S.CustomBackDescription>
              Наша компания гарантирует, что собственность клиента будет
              содержаться в полной безопасности. Имущество экономно размещается
              на складе, без особых усилий с вашей стороны, и надежно защищается
              охранными системами. Сотрудники компании способны решить любую
              возникающую задачу в индивидуальном порядке.
            </S.CustomBackDescription>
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
