import styled from "styled-components";
import logoLitle from "../../assets/headerLogo.svg";

export const StyledFooter = {
  Container: styled.div`
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #202e42;
    padding: 45px 110px;

    @media (max-width: 980px) {
      padding: 36px 25px;
    }
  `,

  Footer: styled.footer`
    display: flex;
    flex-direction: column;
    width: 100%;
  `,
  FooterContainer: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    width: 100%;

    @media (max-width: 980px) {
      align-items: flex-start;
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    @media (min-width: 1000px) {
      align-items: center;
      justify-content: space-between;
      flex-direction: row;
    }

    @media (min-width: 1999px) {
      align-items: flex-start;
    }
  `,

  FooterLogo: styled.img`
    cursor: pointer;
    width: auto;
    height: 127px;

    @media (max-width: 600px) {
      content: url(${logoLitle});

      height: 33px;
      width: 33px;
    }
  `,

  ContainerLogo: styled.div`
    margin-right: 30px;
    @media (max-width: 600px) {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 6px;
    }
  `,

  TextToLogo: styled.div`
    @media (min-width: 1990px) {
      display: none;
    }

    @media (max-width: 600px) {
      display: flex;
      font-size: 21px;
      font-weight: 900;
    }
  `,

  FooterBlock: styled.div`
    display: flex;
    flex-direction: column;
    flex: 1; // Равномерное распределение ширины блоков
    align-items: flex-start;

    @media (max-width: 980px) {
      padding: 18px 65px;
    }

    @media (max-width: 400px) {
      padding: 18px 40px;
    }
  `,

  IconTextWrapper: styled.div`
    gap: 3px;
    display: flex;
    align-items: center;
  `,

  FooterTitle: styled.div`
    font-weight: 700;
    font-size: 24px;
    margin-bottom: 10px;

    @media (max-width: 980px) {
      margin-bottom: 3px;
    }
  `,

  ContainerFooterDescription: styled.div`
    width: 60%;
    @media (max-width: 980px) {
      width: 100%;
    }
  `,

  FooterDescription: styled.div`
    line-height: 1.5;
    font-size: 18px;
    font-weight: 500;
    cursor: pointer;

    @media (max-width: 600px) {
      margin-bottom: 3px;
    }
  `,

  FooterDescriptionLocal: styled.div`
    line-height: 0.9;
    font-size: 18px;
  `,

  FooterButton: styled.button`
    background-color: #202e42;
    color: white;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 7px;
    margin-top: 7px;

    @media (max-width: 980px) {
      display: none;
      width: 95px;
      height: 19px;
      font-size: 9px;
      padding: 0;
    }
  `,

  IconMail: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconInstagram: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconPlace: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconHome: styled.img`
    width: 50px;
    height: 50px;
    cursor: pointer;

    @media (max-width: 600px) {
      position: absolute;
      top: 0;
      right: 0;
    }
  `,

  FormOverlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  `,

  ImageLS: styled.img`
    width: 45px;
    height: 36px;
    object-fit: cover;
  `,

  FooterFlexContainer: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
  `,

  FooterTextContainer: styled.div`
    font-family: "Inria Serif", serif;
    font-style: normal;
    font-size: 13px;
    font-weight: 400;
  `,

  LinkToInst: styled.a`
    text-decoration: none;
    color: inherit;
  `,
};
