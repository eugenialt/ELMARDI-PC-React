import { StyledServices as S } from "./Services.styles";
import { Header } from "../../Components/Header/Header";
import banner from "../../assets/services/banner1.png";
// import tamozhnya from "../../assets/services/tamozhnya.svg";
import tamozhnya from "../../assets/services/tam.svg";
import dock from "../../assets/services/dock.svg";
import servise from "../../assets/services/serv.svg";
import transport from "../../assets/services/transport.svg";
import { useNavigate } from "react-router-dom";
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate("/transportservices");
  };

  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh" }}>
      <Header textColor="black" />
      <S.ServicesSectionLittle>
        <S.ServicesContainer>
          <S.SecvicesBanner src={banner}></S.SecvicesBanner>

          <S.SlideBarWrapper>
            <S.SlideLine></S.SlideLine>
            <S.SlideBarTitle>Наши услуги</S.SlideBarTitle>
            <S.SlideLine></S.SlideLine>
          </S.SlideBarWrapper>
        </S.ServicesContainer>
      </S.ServicesSectionLittle>

      <S.ServicesSection>
        <S.ServicesContainer>
          <S.Row>
            <S.ServiceWrapperImage>
             
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={tamozhnya}></S.ServiceImage>
                <S.ImageFilter></S.ImageFilter>
                <S.ServiceTitle>ТАМОЖЕННЫЙ
                ПРЕДСТАВИТЕЛЬ</S.ServiceTitle>
                <S.ServiceDescription>
                  <S.ServiceDescriptionTextOne>
                    Оформление физических лиц, таможенный досмотр и таможенное
                    оформление
                  </S.ServiceDescriptionTextOne>
                  <S.ServiceButton onClick={handleToCustomer}>
                    ПОДРОБНЕЕ
                  </S.ServiceButton>
                </S.ServiceDescription>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>

            <S.ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={dock}></S.ServiceImage>
                <S.ImageFilter></S.ImageFilter>
                <S.ServiceTitle>ДОКУМЕНТАЦИИ</S.ServiceTitle>
                <S.ServiceDescription>
                  <S.ServiceDescriptionText>Сертификация, аутсорсинг ВЭД, утилизационный сбор, статистическое декларирование</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleToDocumentation}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </S.ServiceDescription>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>
          </S.Row>
        </S.ServicesContainer>
      </S.ServicesSection>

      <S.ServicesSection>
        <S.ServicesContainer>
          <S.RowDown>
            <S.ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={servise}></S.ServiceImage>
                <S.ImageFilter></S.ImageFilter>
                <S.ServiceTitle>СКЛАДСКИЕ УСЛУГИ</S.ServiceTitle>
                <S.ServiceDescription>
                  <S.ServiceDescriptionText>Доставка грузов компаний и личных вещей, услуги грузчиков и погрузочной техники, безопасность собственности</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleHWarehouseClick}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </S.ServiceDescription>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>

            <S.ServiceWrapperImage>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={transport}></S.ServiceImage>
                <S.ImageFilter></S.ImageFilter>
                <S.ServiceTitle>ТРАНСПОРТНЫЕ УСЛУГИ</S.ServiceTitle>
                <S.ServiceDescription>
                  <S.ServiceDescriptionText>Доставка по оптимальному маршуруту, сопровождение нашими специалитами, помощь в погрузке/разгрузке товара</S.ServiceDescriptionText>
                  <S.ServiceButton onClick={handleHTransportClick}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
                </S.ServiceDescription>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>
          </S.RowDown>
        </S.ServicesContainer>
      </S.ServicesSection>
    </div>
  );
};
