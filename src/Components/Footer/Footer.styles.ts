import styled from "styled-components";
import logoLitle from "../../assets/headerLogo.svg";

export const StyledFooter = {
  Container: styled.div`
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #202e42;
    padding: 45px 163px;

    @media (max-width: 600px) {
      padding: 36px 25px;
    }
  `,

  Footer: styled.footer`
    display: flex;
    flex-direction: column;
    width: 100%;
  `,

  FooterContainer: styled.div`
    position: relative;

    display: flex;
    flex-direction: column;
    width: 100%;

    @media (max-width: 460px) {
      align-items: flex-start;
    }

    @media (min-width: 740px) and (max-width: 999px) {
      flex-direction: row;
      justify-content: space-between;
    }

    @media (min-width: 768px) {
      flex-direction: row;
      justify-content: space-between;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      align-items: center;
      justify-content: space-around;
    }

    @media (min-width: 1990px) {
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
    @media (max-width: 600px) {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 6px;
    }
  `,

  TextToLogo: styled.div`
    @media (max-width: 1990px) {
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

    @media (max-width: 500px) {
      padding: 18px 65px;
    }
  `,

  IconTextWrapper: styled.div`
    display: flex;
    align-items: center;
    margin: 5px 0;
  `,

  FooterTitle: styled.div`
    font-weight: 700;
    font-size: 24px;
    margin-bottom: 10px;

    @media (max-width: 600px) {
      margin-bottom: 3px;
    }
  `,

  ContainerFooterDescription: styled.div`
    width: 60%;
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
  `,

  FooterButton: styled.button`
    background-color: #202e42;
    color: #b9a883;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 0.8rem;
    font-weight: 500;
    margin-bottom: 7px;
    margin-top: 7px;

    @media (max-width: 600px) {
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
};
