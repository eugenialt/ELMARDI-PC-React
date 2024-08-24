import styled from "styled-components";
import fon1 from "../../assets/about/fon1.svg";

export const StyledAbout = {
  AboutSectionLittle: styled.section`
    padding: 160px 110px 35px 110px;

    @media (max-width: 990px) {
      padding: 129px 25px 0px 25px;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 170px 263px 50px 263px;
    }
  `,

  AboutSection: styled.section`
    padding: 30px 110px 30px 110px;

    @media (max-width: 990px) {
      padding: 30px 30px 22px 30px;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 50px 263px;
    }
  `,

  AboutContainerLittleSection: styled.div`
    display: flex;
    gap: 20px;
    margin-bottom: 30px;

    @media (max-width: 990px) {
      display: block;
      margin-bottom: 36px;
    }
  `,

  AboutLogoAbout: styled.img`
    width: 600px;
    height: auto;

    @media (max-width: 680px) {
      display: none;
    }
  `,

  AboutLogo: styled.img`
    width: 600px;
    height: auto;

    @media (max-width: 980px) {
      display: none;
    }
  `,

  AboutLittleLogo: styled.img`
    display: none;

    @media (max-width: 980px) {
      display: block;
      width: 100%;
      padding: 0px 0px 36px 0px;
    }
  `,

  AboutDescription: styled.div`
    font-size: 27px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    @media (max-width: 1200px) {
      font-size: 18px;
      width: 100%;
    }
  `,

  SlideBarWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  `,

  SlideBarTitle: styled.div`
    font-size: 40px;
    font-weight: 500;
    text-align: center;
    color: black;
    margin: 0 20px;

    @media (max-width: 990px) {
      font-size: 21px;
      font-weight: 700;
      margin-bottom: 18px;
    }
  `,

  SlideLine: styled.div`
    flex-grow: 1;
    height: 1px;
    background-color: black;
  `,

  AboutFonContainer: styled.div`
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr; /* Два столбца */
    background-image: url(${fon1});
    background-size: cover;
    background-position: center;
    margin: 0 auto;
    justify-content: center;
    align-items: center;
    padding: 0px 110px;
    padding-bottom: 30px;
    height: 281px;

    @media (max-width: 990px) {
      display: block; /* Смена на блочную модель при меньшем размере экрана */
      padding: 20px;
      height: 100%;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 50px 263px;
    }
  `,

  AboutFonItem: styled.div`
    position: relative;
    display: flex;
    justify-content: center;

    @media (max-width: 990px) {
      margin-bottom: 10px; /* Добавьте отступ снизу для элементов */
      justify-content: center; /* Центрирование элементов по горизонтали */
    }

    @media (max-width: 680px) {
      margin-bottom: 15px;
    }
  `,

  AboutFonIcon: styled.img`
    position: absolute;
    top: 10%;
    left: 10%;
    width: 60px;
    height: 60px;

    @media (max-width: 990px) {
      position: relative; /* Смена позиции на относительное при меньшем размере экрана */
      left: -1%; /* Уменьшение отступа от левого края */
      top: 0;
      width: 30px; /* Уменьшение размера иконки */
      height: 30px; /* Уменьшение размера иконки */
    }
  `,

  AboutFonDescription: styled.div`
    position: absolute;
    left: 22%;
    color: white;
    width: 70%;
    font-size: 25px;

    @media (max-width: 990px) {
      width: 70%;
      font-weight: 300;
      position: relative; /* Смена позиции на относительное при меньшем размере экрана */
      left: 4%; /* Уменьшение отступа от левого края */
      font-size: 15px; /* Уменьшение размера шрифта */
    }
  `,

  //   -- Section --

  AboutBlockSection: styled.section``,

  AboutBlock: styled.div`
    background-color: #202e42;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    color: white;

    @media (max-width: 990px) {
      align-items: normal;
      padding: 0px 21px 0px 24px;
    }
  `,

  AboutBlockContainer: styled.div`
    display: flex;
    color: #b9a883;

    @media (max-width: 990px) {
      display: block;
    }
  `,

  AboutBlockTitle: styled.h1`
    text-align: center;
    margin-bottom: 20px;
    color: #b9a883;
    font-size: 36px;
    font-weight: 700;

    @media (max-width: 990px) {
      font-size: 21px;
    }
  `,

  AboutBlockWrapper: styled.div`
    padding: 0 20px 18px 20px;
  `,

  AboutBlockSubTitleBig: styled.div`
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 24px;

    @media (max-width: 990px) {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 18px;
    }
  `,

  AboutBlockSubTitle: styled.div`
    font-size: 27px;
    font-weight: 700;

    @media (max-width: 990px) {
      font-size: 18px;
      font-weight: 500;
    }
  `,

  AboutBlockIcon: styled.img`
    width: 25px;
    height: 25px;
  `,

  AboutBlockDescription: styled.p`
    font-size: 1.2rem;
    font-weight: 400;
    display: block;
    margin-bottom: 0;

    @media (max-width: 990px) {
      font-size: 15px;
    }
  `,
  WrapperIcon: styled.div`
    gap: 10px;
    display: flex;

    @media (max-width: 990px) {
      align-items: center;
    }
  `,

  AboutBlockIconQR: styled.img`
    width: 114px;
    height: 114px;
    padding: 8px 0px 33px 39px;

    @media (max-width: 990px) {
      width: 54px;
      height: 54px;
      padding: 8px 0px 18px 49px;
    }
  `,

  TelefonNumber: styled.div`
    display: block;
    margin-top: 0;
    margin-bottom: 24px;
    font-size: 27px;
    font-weight: 200;

    @media (max-width: 990px) {
      margin-bottom: 17px;
      font-size: 15px;
    }
  `,

  TelefonNumberLast: styled.div`
    display: block;
    marigin-top: 0;
    font-size: 27px;
    font-weight: 200;

    @media (max-width: 990px) {
      margin-bottom: 17px;
      font-size: 15px;
    }
  `,

  WrapperText: styled.div`
    display: block;
  `,

  WrapperTextFlex: styled.div`
    display: block;

    @media (max-width: 990px) {
      display: flex;
      gap: 3px;
    }
  `,

  AboutBlockVisible: styled.div`
    @media (min-width: 990px) {
      display: none;
    }
  `,
};
