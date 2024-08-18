import styled from "styled-components";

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
  `,

  SlideBarWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  `,

  SlideBarTitle: styled.div`
    font-size: 40px;
    font-weight: 400;
    text-align: center;
    color: black;
    margin: 0 20px;
  `,

  SlideLine: styled.div`
    flex-grow: 1;
    height: 1px;
    background-color: black;
  `,

  ServiceWrapperImage: styled.div`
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

    @media (max-width: 360px) {
      width: 333px;
      height: 310px;
    }
  `,

  ServiceImage: styled.img`
    width: 100%;
    background: rgba(0, 0, 0, 0.2);
    height: auto;
  `,

  ServiceTitle: styled.div``,

  ServiceWrapperBackground: styled.div``,

  ServiceDescription: styled.div``,

  ServiceButton: styled.button`
    position: absolute;
    bottom: 4%;
    left: 5%;
    right: 59%;
    color: #202e42;
    font-size: 19px;
    background-color: #b9a883;
    padding: 10px;
    z-index: 2;
    cursor: pointer;
    font-weight: 700;
    border: none;

    @media (max-width: 1999px) {
      position: absolute;
      bottom: -15%;
      left: 5%;
      right: 58%;
      padding: 20px 49px;
    }
    @media (max-width: 1699px) {
      position: absolute;
      bottom: -15%;
      left: 5%;
      right: 59%;
      padding: 10px;
    }

    @media (max-width: 600px) {
      font-size: 16px;
      bottom: -16%;
      left: 5%;
      width: 132px;
      height: 33px;
    }

    @media (max-width: 500px) {
      // font-size: 12px;
      // bottom: -15%;
      // left: 8%;
      // width: 114px;
      // height: 18px;

      font-size: 12px;
      bottom: -16%;
      left: 5%;
      width: 131px;
      height: 29px;
    }

    @media (max-width: 360px) {
        bottom: -23%;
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
