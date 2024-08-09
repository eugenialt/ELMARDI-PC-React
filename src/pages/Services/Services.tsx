import { StyledServices as S } from "./Services.styles";
import { Header } from "../../Components/Header/Header";
import banner from "../../assets/services/banner1.png";
// import tamozhnya from "../../assets/services/tamozhnya.svg";
import tamozhnya from "../../assets/services/tam.svg";
import dock from "../../assets/services/dockumentation.png";
import servise from "../../assets/services/servise.png";
import transport from "../../assets/services/transport.png";
import { useNavigate } from "react-router-dom";
export const Services = () => {
  const navigate = useNavigate();

  const handleToCustomer = () => {
    navigate("/customer");
  };

  const handleToDocumentation = () => {
    navigate("/documentation");
  };

  
  const handleHWarehouseClick = () => {
    navigate("/warehouseservices");
  };

  const handleHTransportClick = () => {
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
              <S.ServiceTitle></S.ServiceTitle>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={tamozhnya}></S.ServiceImage>
                <S.ServiceDescription></S.ServiceDescription>
                <S.ServiceButton onClick={handleToCustomer}>
                  ПОДРОБНЕЕ
                </S.ServiceButton>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>

            <S.ServiceWrapperImage>
              <S.ServiceTitle></S.ServiceTitle>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={dock}></S.ServiceImage>
                <S.ServiceDescription></S.ServiceDescription>
                <S.ServiceButton onClick={handleToDocumentation}>ПОДРОБНЕЕ</S.ServiceButton>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>
          </S.Row>
        </S.ServicesContainer>
      </S.ServicesSection>

      <S.ServicesSection>
        <S.ServicesContainer>
          <S.RowDown>
            <S.ServiceWrapperImage>
              <S.ServiceTitle></S.ServiceTitle>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={servise}></S.ServiceImage>
                <S.ServiceDescription></S.ServiceDescription>
                <S.ServiceButton onClick={handleHWarehouseClick}>ПОДРОБНЕЕ</S.ServiceButton>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>

            <S.ServiceWrapperImage>
              <S.ServiceTitle></S.ServiceTitle>
              <S.ServiceWrapperBackground>
                <S.ServiceImage src={transport}></S.ServiceImage>
                <S.ServiceDescription></S.ServiceDescription>
                <S.ServiceButton onClick={handleHTransportClick}>ПОДРОБНЕЕ</S.ServiceButton>
              </S.ServiceWrapperBackground>
            </S.ServiceWrapperImage>
          </S.RowDown>
        </S.ServicesContainer>
      </S.ServicesSection>
    </div>
  );
};
