import styled from "styled-components";
import homeBackground from "../../assets/HomeBackground.png";
import section3 from "../../assets/section3/block.svg";
import fon from "../../assets/section4/fon.svg";

export const StyledHome = {
  Section: styled.section`
    color: #fafafa; 
  height: 100vh;
  `,
  HomeContainer: styled.div`
    width: 100%;
  height: 100%;
  background-image: url(${homeBackground});
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  `,

  HomeBlock: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    align-items: center;
    line-height: 1;
    padding: 50px 0 0 0;

    @media (max-width: 1990px) {
      padding: 50px 0 0 0 ;
    }
  `,
  HomeTitle: styled.div`
    font-size: 6rem;
    font-weight: 600;
  `,
  HomeSubtitle: styled.div`
    font-size: 2rem;
    padding: 0px 0 15px 0;
  `,
  HomeDescription: styled.div`
    font-size: 2rem;
    max-width: 52rem;
    text-align: center;
    margin-bottom: 20px;
  `,

  HomeButton: styled.button`
    background-color: #fafafa;
    color: #202e42;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 1.5rem;
    font-weight: 500;
    margin-bottom: 7px;
  `,

  HomeLine: styled.img``,

  // Section -- 3 -- Litle

  SectionLitle: styled.section`
    width: 100%;

    margin: 0 auto;
    background-image: url(${section3});
    margin-top: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 0px;
    color: white;
  `,

  Title: styled.div`
    font-size: 2.7rem;
    color: white;
    text-align: center;
  `,

  TitleChoise: styled.div`
    font-size: 2.7rem;
    color: white;
    text-align: center;
    margin-bottom: 50px;
  `,

  // Big -- 3 -- Section
  SectionBig: styled.section`
    width: 100%;
    background-color: #202e42;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 60px 0px;
    height: 100%;
    margin: 0 auto;
  `,
  FlexContainer: styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
    align-items: center;
  `,
  FlexItem: styled.div`
    flex: 1;
  `,

  FLexLineBox: styled.div`
    position: relative; /* Используется для позиционирования стрелочки относительно текста */
    margin-bottom: 20px; /* Отступ снизу */
  `,

  TextP: styled.div`
    color: white;
    font-size: 25px;
  `,

  PunktDescription: styled.div`
    color: white;
    position: relative;
    padding-left: 20px;
    margin-bottom: 10px;
    font-size: 25px;

    &::before {
      content: "•";
      position: absolute;
      left: 0;
      top: 0;
      font-size: 20px;
    }
  `,
  FlexItemImage: styled.img`
    flex: 1;
    max-width: 50%;
    height: auto;
  `,
  Line3: styled.img``,

  FlexItemImageTwo: styled.img`
    flex: 1;
    max-width: 50%;
    height: auto;
    padding-right: 50px;
  `,

  LineTextContainer: styled.div`
  display: flex;
  gap: 20px;`,

  // -- Section -- 4 --

  SectionChoise: styled.section``,

  ContainerChoice: styled.div`
    width: 100%;
    height: 600px;
    background-image: url(${fon});
    background-size: cover;
    background-position: center;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
  `,
};
