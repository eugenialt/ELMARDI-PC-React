import styled from "styled-components";
import fon1 from "../../assets/about/fon1.svg";

export const StyledAbout = {
  AboutSectionLittle: styled.section`
    padding: 160px 110px 35px 110px;
  `,

  AboutSection: styled.section`
    padding: 30px 110px 30px 110px;
  `,

  AboutContainerLittleSection: styled.div`
    display: flex;
    gap: 20px;
    margin-bottom: 30px;
  `,

  AboutLogo: styled.img`
    width: 600px;
    height: auto;
  `,

  AboutDescription: styled.div`
    font-size: 1.5rem;
    width: 47%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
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
  `,

  AboutFonItem: styled.div`
    position: relative;
    display: flex;
    justify-content: center;
  `,

  AboutFonIcon: styled.img`
    position: absolute;
    top: 10%;
    left: 10%;
    width: 60px;
    height: 60px;
  `,

  AboutFonDescription: styled.div`
    position: absolute;
    left: 22%;
    color: white;
    width: 60%;
    font-size: 25px;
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
  `,

  AboutBlockContainer: styled.div`
    display: flex;
    color: #b9a883;
  `,

  AboutBlockTitle: styled.h1`
    text-align: center;
    margin-bottom: 20px;
    color: #b9a883;
    font-size: 1.5rem;
    font-weight: 700;
  `,

  AboutBlockWrapper: styled.div`
    padding: 0 20px;
  `,

  AboutBlockSubTitle: styled.div`
    font-size: 1.5rem;
    font-weight: 700;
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
  `,
  WrapperIcon: styled.div`
        gap: 10px;
    display: flex;
    align-items: center;
  `,

  AboutBlockIconQR: styled.img`
    width: 100px;
    height: 100px;
    padding: 20px 33px;`,

  TelefonNumber: styled.div`
  display: block;
    margin-top: 0;
  `,    

  WrapperText: styled.div`
   display: block;`,
};
