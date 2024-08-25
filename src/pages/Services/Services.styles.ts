import styled from "styled-components";
export const ImageFilter = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #202e42;
  opacity: 0.5;
`;

export const StyledServices = {
  ServicesSectionLittle: styled.section`
    padding: 160px 110px 0px 110px;

    @media (max-width: 990px) {
      padding: 160px 15px 0px 15px;
    }
  `,

  ServicesSection: styled.section`
    display: flex;
    justify-content: center;
    margin-bottom: 149px;
    padding: 0px 110px;

    @media (max-width: 1500px) {
      margin-bottom: 84px;
    }

    @media (max-width: 990px) {
      padding: 0px 0px;
      flex-direction: column;
    }

    @media (max-width: 640px) {
      margin-bottom: 110px;
    }
  `,

  SecvicesBanner: styled.img`
    background-size: cover;
    background-position: center;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    margin-bottom: 20px;

    @media (max-width: 1024px) {
    }
  `,

  ServicesContainer: styled.div`
    padding: 20px 0px;

    @media (max-width: 990px) {
      padding: 15px 0px;
    }
  `,

  SlideBarWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  `,

  SlideBarTitle: styled.div`
    font-size: 45px;
    font-weight: 700;
    text-align: center;
    color: black;
    margin: 0 20px;

    @media (max-width: 990px) {
      font-size: 21px;
    }
  `,

  SlideLine: styled.div`
    flex-grow: 1;
    height: 1px;
    background-color: black;
  `,

  ServiceTitle: styled.div`
    position: absolute;
    top: -156%;
    left: 21px;
    right: 0;
    font-size: 36px;
    color: white;

    @media (min-width: 1560px) and (max-width: 1999px) {
      font-size: 44px;
          top: -248%;

    }

    @media (max-width: 900px) {
      top: -187%;
      font-size: 21px;
      left: 35px;
    }

    @media (max-width: 360px) {
      top: -158%;
    }
  `,

  ServiceWrapperBackground: styled.div`
    opacity: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    transition: all 0.3s ease;
  `,

  ServiceDescriptionText: styled.div`
    font-size: 25px;
    color: #b9a883;
    padding: 32px 31px 23px 21px;

    @media (max-width: 900px) {
      font-size: 18px;
      padding: 12px 18px 22px 18px;
    }
  `,

  ServiceDescriptionTextOne: styled.div`
    font-size: 25px;
    color: #b9a883;
    padding: 32px 31px 50px 21px;

    @media (max-width: 900px) {
      font-size: 18px;
      padding: 12px 18px 22px 18px;
    }
  `,

  ServiceButton: styled.button`
    margin: 0px 0px 32px 21px;
    color: #202e42;
    font-size: 18px;
    background-color: #b9a883;
    padding: 10px 20px;
    cursor: pointer;
    font-weight: 700;
    border: none;

    @media (max-width: 900px) {
      font-size: 12px;
      padding: 6px 21px;
    }
  `,

  Row: styled.div`
    display: flex;
    gap: 16px;
    @media (max-width: 1440px) {
      margin-bottom: 16px;
    }

    @media (max-width: 1999px) {
      margin-bottom: 76px;
    }

    @media (max-width: 990px) {
      margin-bottom: 0px;
      flex-direction: column;
      align-items: center;
      gap: 100px;
    }
  `,

  RowDown: styled.div`
    display: flex;
    margin-top: -8%;
    gap: 16px;
    margin-bottom: 16px;

    @media (max-width: 990px) {
      flex-direction: column;
      align-items: center;
      gap: 100px;
    }
  `,
};

export const ServiceImage = styled.img`
  width: 100%;
  height: auto;
  position: relative;

  @media (max-width: 900px) {
    height: auto;
  }
`;

export const ServiceWrapperImage = styled.div`
  position: relative;
  height: 700px;
  width: 700px;


  @media (max-width: 1440px) {
    height: 500px;
    width: 500px;
  }

  @media (max-width: 1699px) {
    height: 500px;
    width: 500px;
  }

  @media (max-width: 990px) {
    width: 460px;
    height: 450px;
  }

  @media (max-width: 640px) {
    width: 368px;
    height: 360px;
  }

  @media (max-width: 390px) {
    width: 344px;

  }
  @media (max-width: 360px) {
    width: 333px;
    height: 310px;
  }

  @media (max-width: 350px) {
    width: 315px;
  }
`;

export const ServiceDescription = styled.div`
  width: 100%;
  height: 215px;
  position: absolute;
  left: 0;
  right: 0;
  bottom: -68px;
  background: #202e42;
  transition: transform 0.3s ease; /* Плавное увеличение вверх */
  cursor: pointer;

  &:hover {
    bottom: -110px;
    height: 300px;
    transform: translateY(-30px); /* Перемещение вверх при наведении */
  }


  @media (max-width: 900px) {
    height: 146px;

    &:hover {
      bottom: -80px;
      height: 220px;
    }
  }

  ${ImageFilter}:hover & {
    opacity: 0%; /* Прозрачность пропадает */
  }

  @media  (min-width: 1560px) and (max-width: 1999px){
    bottom: -83px;

    &:hover {
      height: 290px;
    }
  }

  &:hover ${ImageFilter} {
    opacity: 0.3; /* Пример изменения прозрачности при наведении */
  }

  &:hover ${StyledServices.ServiceTitle} {
    top: 0;
    display: flex;
    position: relative;
    margin: 16px 0px 0px 0px;

    @media (max-width: 900px) {
      left: 20px;
      width: 80%;
    }
  }
`;


export const ServiceDescriptionTwo = styled.div`
  width: 100%;
  height: 215px;
  position: absolute;
  left: 0;
  right: 0;
  bottom: -68px;
  background: #202e42;
  transition: transform 0.3s ease; /* Плавное увеличение вверх */
  cursor: pointer;

  &:hover {
    bottom: -110px;
    height: 300px;
    transform: translateY(-30px); /* Перемещение вверх при наведении */
  }


  @media (max-width: 900px) {
    height: 146px;

    &:hover {
      bottom: -80px;
      height: 220px;
    }
  }

  ${ImageFilter}:hover & {
    opacity: 0%; /* Прозрачность пропадает */
  }

  @media  (min-width: 1560px) and (max-width: 1999px){
    bottom: -83px;

    &:hover {
      height: 350px;
    }
  }

  &:hover ${ImageFilter} {
    opacity: 0.3; /* Пример изменения прозрачности при наведении */
  }

  &:hover ${StyledServices.ServiceTitle} {
    top: 0;
    display: flex;
    position: relative;
    margin: 16px 0px 0px 0px;

    @media (max-width: 900px) {
      left: 20px;
      width: 80%;
    }
  }
`;
