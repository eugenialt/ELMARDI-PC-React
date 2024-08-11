import styled from "styled-components";

export const StyledFooter = {
  Container: styled.div`
    margin-top: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
    color: #202e42;

    @media (min-width: 740px) and (max-width: 999px) {
      padding: 40px 20px; /* Увеличение отступов для экрана 740px */
    }

    @media (min-width: 768px) {
      flex-direction: row;
      padding: 60px 30px;
      align-items: center;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      padding: 50px 50px;
    }

    @media (max-width: 600px) {
           flex-direction: unset;

    align-items: inherit;
    }

    @media (min-width: 1990px) {
      padding: 60px 120px;
    }
  `,

  Footer: styled.footer`
    display: flex;
    flex-direction: column;
    width: 100%;
  `,

  FooterContainer: styled.div`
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
    width: 100px;
    height: auto;
    margin-bottom: 20px;

    @media (min-width: 740px) and (max-width: 999px) {
      width: 180px; /* Размер логотипа для экрана 740px */
      height: auto;
    }

    @media (min-width: 768px) {
      width: 200px;
      height: auto;
      margin-bottom: 0;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      width: 250px;
      height: auto;
    }

    @media (min-width: 1990px) {
      width: 450px;
      height: auto;
    }
  `,

  FooterBlock: styled.div`
    display: flex;
    flex-direction: column;
    margin: 0 20px 20px 20px;

    @media (min-width: 740px) and (max-width: 999px) {
      margin: 0 15px 15px 15px; /* Отступы для экрана 740px */
    }

    @media (min-width: 768px) {
      margin: 0;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      margin: 0 30px 20px 30px;
    }

    @media (min-width: 1990px) {
      margin: 0 40px 20px 40px;
    }
  `,

  IconTextWrapper: styled.div`
    display: flex;
    align-items: center;
    margin: 5px 0;

    @media (min-width: 740px) and (max-width: 999px) {
      margin: 6px 0;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      margin: 8px 0;
    }

    @media (min-width: 1990px) {
      margin: 10px 0;
    }
  `,

  FooterTitle: styled.div`
    font-weight: 600;
    font-size: 22px;
    margin-bottom: 10px;

    @media (min-width: 740px) and (max-width: 999px) {
      font-size: 20px; /* Размер шрифта для экрана 740px */
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      font-size: 24px;
    }

    @media (min-width: 1990px) {
      font-size: 26px;
    }
  `,

  FooterDescription: styled.div`
    line-height: 1.5;
    font-size: 20px;
    cursor: pointer;

    @media (min-width: 740px) and (max-width: 999px) {
      font-size: 18px; /* Размер шрифта для экрана 740px */
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      font-size: 22px;
    }

    @media (min-width: 1990px) {
      font-size: 24px;
    }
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

    @media (min-width: 740px) and (max-width: 999px) {
      padding: 8px 15px; /* Размеры кнопки для экрана 740px */
      font-size: 0.75rem;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      padding: 12px 25px;
      font-size: 0.9rem;
    }

    @media (min-width: 1990px) {
      padding: 15px 30px;
      font-size: 1rem;
    }
  `,

  IconMail: styled.img`
    width: 17px;
    height: 17px;

    @media (min-width: 740px) and (max-width: 999px) {
      width: 15px;
      height: 15px;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      width: 20px;
      height: 20px;
    }

    @media (min-width: 1990px) {
      width: 25px;
      height: 25px;
    }
  `,

  IconInstagram: styled.img`
    width: 17px;
    height: 17px;

    @media (min-width: 740px) and (max-width: 999px) {
      width: 15px;
      height: 15px;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      width: 20px;
      height: 20px;
    }

    @media (min-width: 1990px) {
      width: 25px;
      height: 25px;
    }
  `,

  IconPlace: styled.img`
    width: 17px;
    height: 17px;

    @media (min-width: 740px) and (max-width: 999px) {
      width: 15px;
      height: 15px;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      width: 20px;
      height: 20px;
    }

    @media (min-width: 1990px) {
      width: 25px;
      height: 25px;
    }
  `,

  IconHome: styled.img`
    width: 50px;
    height: 50px;
    cursor: pointer;

    @media (min-width: 740px) and (max-width: 999px) {
      width: 45px; /* Размер иконки для экрана 740px */
      height: 45px;
    }

    @media (min-width: 1000px) and (max-width: 1990px) {
      width: 60px;
      height: 60px;
    }

    @media (min-width: 1990px) {
      width: 75px;
      height: 75px;
    }
  `,
};
