import { StyledServices as S } from "./Services.styles";
import { Header } from "../../Components/Header/Header";
import banner from "../../assets/services/banner.svg";
// import tamozhnya from "../../assets/services/tamozhnya.svg";
import tamozhnya from "../../assets/services/tam.svg";
import dock from "../../assets/services/dock.svg";
import servise from "../../assets/services/serv.svg";
import transport from "../../assets/services/transport.svg";
import { useNavigate } from "react-router-dom";
import {ServiceWrapperImage, ServiceImage, ImageFilter, ServiceDescription, ServiceDescriptionTwo} from "./Services.styles";
export const Services = () => {
  const navigate = useNavigate();

  const handleToCustomer = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate("/customer");
  };

  const handleToDocumentation = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate("/documentation");
  };

  const handleHWarehouseClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate("/warehouseservices");
  };

  const handleHTransportClick = () => {
    document.body.style.overflow = "visible";
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate("/transportservices");
  };

  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh" }}>
      <Header  />
      <S.ServicesSectionLittle>
        <S.ServicesContainer>
          <S.SecvicesBanner src={banner}></S.SecvicesBanner>

          <S.SlideBarWrapper>
            <S.SlideLine></S.SlideLine>
            <S.SlideBarTitle>НАШИ УСЛУГИ</S.SlideBarTitle>
            <S.SlideLine></S.SlideLine>
          </S.SlideBarWrapper>
        </S.ServicesContainer>
      </S.ServicesSectionLittle>

      <S.ServicesSection>
        <S.ServicesContainer>
          <S.Row>
            <ServiceWrapperImage>
             
              <S.ServiceWrapperBackground>
                <ServiceImage src={tamozhnya}></ServiceImage>
                <ImageFilter></ImageFilter>
                <ServiceDescriptionTwo>
                <S.ServiceTitle>ТАМОЖЕННЫЙ
                ПРЕДСТАВИТЕЛЬ</S.ServiceTitle>
                  <S.ServiceDescriptionTextOne>
                    Оформление физических лиц, таможенный досмотр и таможенное
                    оформление
                  </S.ServiceDescriptionTextOne>
                  <S.ServiceButton onClick={handleToCustomer}>
                    ПОДРОБНЕЕ
                  </S.ServiceButton>
                </ServiceDescriptionTwo>
              </S.ServiceWrapperBackground>
            </ServiceWrapperImage>

            <ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <ServiceImage src={dock}></ServiceImage>
                <ImageFilter></ImageFilter>
                <ServiceDescription>
                <S.ServiceTitle>ДОКУМЕНТАЦИИ</S.ServiceTitle>
                  <S.ServiceDescriptionText>Сертификация, аутсорсинг ВЭД, утилизационный сбор, статистическое декларирование</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleToDocumentation}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </ServiceDescription>
              </S.ServiceWrapperBackground>
            </ServiceWrapperImage>
          </S.Row>
        </S.ServicesContainer>
      </S.ServicesSection>

      <S.ServicesSection>
        <S.ServicesContainer>
          <S.RowDown>
            <ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <ServiceImage src={servise}></ServiceImage>
                <ImageFilter></ImageFilter>
                <ServiceDescription>
                <S.ServiceTitle>СКЛАДСКИЕ УСЛУГИ</S.ServiceTitle>
                  <S.ServiceDescriptionText>Доставка грузов компаний и личных вещей, услуги грузчиков и погрузочной техники, безопасность собственности</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleHWarehouseClick}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </ServiceDescription>
              </S.ServiceWrapperBackground>
            </ServiceWrapperImage>

            <ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <ServiceImage src={transport}></ServiceImage>
                <ImageFilter></ImageFilter>
                <ServiceDescription>
                <S.ServiceTitle>ТРАНСПОРТНЫЕ УСЛУГИ</S.ServiceTitle>
                  <S.ServiceDescriptionText>Доставка по оптимальному маршуруту, сопровождение нашими специалитами, помощь в погрузке/разгрузке товара</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleHTransportClick}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </ServiceDescription>
              </S.ServiceWrapperBackground>
            </ServiceWrapperImage>
          </S.RowDown>
        </S.ServicesContainer>
      </S.ServicesSection>
    </div>
  );
};
