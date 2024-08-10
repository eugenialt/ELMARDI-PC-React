import styled from "styled-components";

export const StyledFooter = {
  Container: styled.div`
    margin-top: auto; /* Это обеспечит, что footer всегда будет внизу */
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
    color: #202e42;
    
    @media (min-width: 768px) {
      flex-direction: row;
      padding: 60px 30px;
      align-items: center;
    }
    
    @media (min-width: 1990px) {
      padding: 60px 120px; /* Увеличение отступов на больших экранах */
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
    align-items: center;
    width: 100%;
    
    @media (min-width: 768px) {
      flex-direction: row;
      justify-content: space-between;
    }
    
    @media (min-width: 1990px) {
      align-items: flex-start; /* Центрирование по вертикали для больших экранов */
    }
  `,

  FooterLogo: styled.img`
    cursor: pointer;
    width: 100px;
    height: auto;
    margin-bottom: 20px;
    
    @media (min-width: 768px) {
      width: 360px;
      height: 200px;
      margin-bottom: 0;
    }
    
    @media (min-width: 1990px) {
      width: 450px; /* Увеличение размера логотипа на больших экранах */
      height: auto;
    }
  `,

  FooterBlock: styled.div`
    display: flex;
    flex-direction: column;
    margin: 0 20px 20px 20px;
    
    @media (min-width: 768px) {
      margin: 0;
    }
    
    @media (min-width: 1990px) {
      margin: 0 40px 20px 40px; /* Увеличение отступов для больших экранов */
    }
  `,

  IconTextWrapper: styled.div`
    display: flex;
    align-items: center;
    margin: 5px 0;
    
    @media (min-width: 1990px) {
      margin: 10px 0; /* Увеличение отступов для больших экранов */
    }
  `,

  FooterTitle: styled.div`
    font-weight: 600;
    font-size: 22px;
    margin-bottom: 10px;
    
    @media (min-width: 1990px) {
      font-size: 26px; /* Увеличение размера шрифта для больших экранов */
    }
  `,

  FooterDescription: styled.div`
    line-height: 1.5;
    font-size: 20px;
    cursor: pointer;
    
    @media (min-width: 1990px) {
      font-size: 24px; /* Увеличение размера шрифта для больших экранов */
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
    
    @media (min-width: 1990px) {
      padding: 15px 30px; /* Увеличение отступов кнопки для больших экранов */
      font-size: 1rem; /* Увеличение размера шрифта для кнопки на больших экранах */
    }
  `,

  IconMail: styled.img`
    width: 17px;
    height: 17px;
    
    @media (min-width: 1990px) {
      width: 25px; /* Увеличение размеров иконок для больших экранов */
      height: 25px;
    }
  `,

  IconInstagram: styled.img`
    width: 17px;
    height: 17px;
    
    @media (min-width: 1990px) {
      width: 25px; /* Увеличение размеров иконок для больших экранов */
      height: 25px;
    }
  `,

  IconPlace: styled.img`
    width: 17px;
    height: 17px;
    
    @media (min-width: 1990px) {
      width: 25px; /* Увеличение размеров иконок для больших экранов */
      height: 25px;
    }
  `,

  IconHome: styled.img`

    width: 50px;
    height: 50px;
    cursor: pointer;
    
    @media (min-width: 1990px) {
      width: 75px; /* Увеличение размера иконки для больших экранов */
      height: 75px;
    }
  `,
};
