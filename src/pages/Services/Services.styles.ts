import styled from "styled-components";

export const StyledServices = {
  ServicesSectionLittle: styled.section`
    padding: 160px 90px 0px 90px;
  `,

  ServicesSection: styled.section`
  margin-bottom: 40px;
    padding: 0px 90px;
  `,

  SecvicesBanner: styled.img`
    background-size: cover;
    background-position: center;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    margin-bottom: 20px;
  `,

  ServicesContainer: styled.div`
    padding: 20px 90px;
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
    height: 100%;
    width: 100%;
  `,

  ServiceImage: styled.img`
    width: 100%;
    background: rgba(0, 0, 0, 0.2);
    height: auto;
  `,

  ServiceTitle: styled.div`
  `,

  ServiceWrapperBackground: styled.div``,

  ServiceDescription: styled.div``,

  ServiceButton: styled.button`
  position: absolute;
    bottom: 3%;
    left: 3%;
    right: 50%;
    color: #202E42;
    font-size: 24px;
    background-color: #B9A883;
    padding: 10px 10px;
    z-index: 2;
    cursor: pointer;
  `,

  Row: styled.div`
    display: flex;
    gap: 16px;
    margin-bottom: 16px;
  `,

  RowDown: styled.div`
    display: flex;
    margin-top: -8%;
    gap: 16px;
    margin-bottom: 16px;
  `,
};
