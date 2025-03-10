import styled, { keyframes } from "styled-components";
import section3 from "../../assets/section3/block.svg";
import fon from "../../assets/section4/fon.svg";
import icon1 from "../../assets/home/icon1.svg";
import icon2 from "../../assets/home/icon2.svg";
import icon3 from "../../assets/home/icon3.svg";
import icon4 from "../../assets/home/icon4.svg";

interface HeaderContainerProps {
  $textColor?: string;
}

const shimmer = keyframes`
0% { background-position: -200px 0; }
100% { background-position: 200px 0; }
`;

const SkeletonBase = styled.div`
  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.2s infinite linear;
  border-radius: 8px;
`;

export const StyledHome = {
  Section: styled.section`
    color: #fafafa;

    @media (max-width: 1441px) {
      height: 100vh;
    }
  `,

  SectionContainer: styled.div`
    color: #fafafa;
  `,

  Video: styled.video`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -1;
  `,

  HomeContainer: styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    @keyframes droneFlyDown {
      0% {
        background-size: 120%;
        background-position: center top;
      }
      50% {
        background-size: 150%;
        background-position: center 85%; /* Более длинная прокрутка вниз */
      }
      100% {
        background-size: 120%;
        background-position: center top;
      }
    }

    animation: droneFlyDown 6s ease-in-out infinite;

    @media (max-width: 1000px) {
      background-size: contain;
    }

    @media (max-width: 9999px) {
      height: 100vh;
    }
  `,

  HomeBlock: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    align-items: center;
    line-height: 1;

    @media (max-width: 9991px) {
      padding: 412px 20px 130px 20px;
    }

    @media (max-width: 1441px) {
      padding: 412px 20px 93px 20px;
    }

    @media (max-width: 1000px) {
      padding: 328px 0px 0 0px;
    }
  `,
  HomeTitle: styled.div`
    font-size: 6rem;
    font-weight: 600;
    line-height: 1.5;

    @media (max-width: 980px) {
      font-size: 33px;
    }
    @media (max-width: 400px) {
      font-size: 30px;
    }
  `,
  HomeSubtitle: styled.div`
    font-size: 33px;
    padding: 0px 0 15px 0;
    text-align: center;
    max-width: 800px;
    margin: 0 auto;

    @media (max-width: 980px) {
      font-size: 18px;
      max-width: 400px;
    }

    @media (max-width: 400px) {
      font-size: 15px;
      font-weight: 200;
    }
  `,
  HomeDescription: styled.div`
    font-size: 24px;
    max-width: 43rem;
    text-align: center;

    @media (max-width: 1000px) {
      font-size: 15px;
      max-width: 20rem;
    }

    @media (max-width: 1441px) {
      margin-bottom: 45px;
    }

    @media (max-width: 9991px) {
      margin-bottom: 22px;
    }

    @media (max-width: 400px) {
      padding: 0 20px;
    }

    @media (max-width: 360px) {
      padding: 0 11px;
    }
  `,

  HomeButton: styled.button`
    background-color: rgba(250, 250, 250, 0);
    backdrop-filter: blur(10px);
    border: solid 1px #fafafa;
    color: white;
    cursor: pointer;
    padding: 13px 51px;
    font-size: 25px;
    font-weight: 900;
    -webkit-backdrop-filter: blur(10px);

    @media (max-width: 1441px) {
      margin-bottom: 93px;
    }

    @media (max-width: 1650px) {
      margin-bottom: 22px;
    }

    @media (max-width: 980px) {
      font-size: 12px;
      padding: 6px 9px;
    }
  `,

  HomeLine: styled.img`
    @media (max-width: 1561px) {
      margin-bottom: 45px;
    }
    @media (max-width: 1441px) {
      margin-bottom: 93px;
    }
  `,

  // Section -- 3 -- Litle

  SectionLitle: styled.section`
    width: 100%;
    margin: 0 auto;
    background-image: url(${section3});
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 67px 0px;
    color: white;

    @media (max-width: 560px) {
      background-image: none;
      background-color: #202e42;
      margin-bottom: 0px;
      padding: 36px 0px;
    }
  `,

  Title: styled.div`
    font-size: 36px;
    color: white;
    text-align: center;
    font-weight: 900;

    @media (max-width: 980px) {
      font-size: 21px;
      margin-bottom: 0px;
    }

    @media (max-width: 400px) {
      font-size: 18px;
    }
  `,

  TitleChoise: styled.div`
    font-size: 2.7rem;
    color: white;
    text-align: center;
    margin-bottom: 50px;
    justify-content: center;
    display: flex;

    @media (max-width: 1990px) {
      width: 70%;
    }

    @media (max-width: 460px) {
      font-size: 15px;
      width: 70%;
      margin-bottom: 15px;
    }
  `,

  // Big -- 3 -- Section
  SectionBig: styled.section`
    background-color: #202e42;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 51px 163px;
    height: 100%;
    margin: 0 auto;

    @media (min-width: 1600px) and (max-width: 1999px) {
      padding: 51px 307px;
    }

    @media (max-width: 990px) {
      display: block;
      padding: 3px 0px;
    }
  `,

  FlexContainer: styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    align-items: center;

    @media (max-width: 990px) {
      justify-content: center;
      align-items: center;
      display: flex;
      flex-direction: column;
    }
    @media (max-width: 680px) {
      margin-bottom: 0px;
    }
  `,

  FlexItem: styled.div`
    flex: 1;

    @media (max-width: 990px) {
      position: absolute;
      left: 7%;
      color: white;
      z-index: 1;
    }

    @media (max-width: 980px) {
      left: 28%;
    }

    @media (max-width: 580px) {
      left: 16%;
    }

    @media (max-width: 480px) {
      left: 12%;
    }

    @media (max-width: 400px) {
      left: 8%;
    }

    @media (max-width: 400px) {
      left: 14%;
    }
  `,

  FLexLineBox: styled.div`
    position: relative;
    margin-bottom: 24px;
  `,

  TextP: styled.div`
    color: white;
    font-size: 24px;
  `,

  PunktDescription: styled.div`
    color: white;
    position: relative;
    padding-left: 20px;
    font-size: 24px;
    font-weight: 300;

    &::before {
      content: "•";
      position: absolute;
      left: 0;
      top: 0;
      font-size: 20px;
    }

    @media (min-width: 1600px) and (max-width: 1999px) {
      width: 86%;
    }

    @media (max-width: 1100px) {
      font-size: 18px;
    }
    @media (max-width: 990px) {
      font-size: 30px;
    }

    @media (max-width: 980px) {
      font-size: 16px;
    }

    @media (max-width: 400px) {
      font-size: 13px;
      width: 90%;
    }
  `,

  FlexItemImage: styled.img`
    flex: 1;
    width: 50%;
    height: auto;

    @media (max-width: 1200px) {
      width: 40%;
    }

    @media (max-width: 990px) {
      width: 100%;
    }
  `,

  Line3: styled.img`
    width: 45px;
    @media (max-width: 990px) {
      width: 10%;
      height: auto;
    }
  `,

  FlexItemImageTwo: styled.img`
    flex: 1;
    width: 50%;
    height: auto;
    padding-right: 50px;

    @media (max-width: 1100px) {
      width: 40%;
    }

    @media (max-width: 990px) {
      width: 100%;
      padding-right: 0;
    }
  `,

  LineTextContainer: styled.div`
    padding: 0px 0px;
    display: flex;
    gap: 20px;
  `,

  // -- Section -- 4 --

  SectionChoise: styled.section``,

  ContainerChoice: styled.div`
    padding: 258px 203px 166px 203px;
    background-image: url(${fon});
    background-size: cover;
    background-position: center;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;

    @media (max-width: 1200px) {
      padding: 258px 10px 166px 10px;
    }

    @media (max-width: 580px) {
      width: auto;
      height: 168px;
      padding: 0px 80px 0px 80px;
    }

    @media (max-width: 400px) {
      width: auto;
      height: 168px;
      padding: 0px 20px 0px 20px;
    }
  `,

  ChoiseButton: styled.button`
    background-color: #fafafa;
    color: #202e42;
    border: none;
    cursor: pointer;
    padding: 13px 49px;
    font-size: 25px;
    font-weight: 900;

    @media (max-width: 980px) {
      padding: 6px 9px;
      font-size: 12px;
    }
  `,

  ChoiseTitleF: styled.div`
    font-size: 36px;
    color: white;
    text-align: center;
    justify-content: center;
    display: flex;

    @media (max-width: 1200px) {
      font-size: 30px;
    }
    @media (max-width: 980px) {
      font-size: 15px;
    }
  `,

  ChoiseTitle: styled.div`
    font-size: 36px;
    color: white;
    text-align: center;
    margin-bottom: 45px;
    justify-content: center;
    display: flex;

    @media (max-width: 1300px) {
      font-size: 30px;
    }
    @media (max-width: 980px) {
      font-size: 15px;
      margin-bottom: 10px;
    }

    @media (max-width: 400px) {
      font-size: 18px;
    }
    @media (max-width: 390px) {
      font-size: 16px;
    }
  `,

  // Menu

  IconMenu: styled.img`
    width: 18px;
    height: 12px;
  `,

  HeaderMenu: styled.div<HeaderContainerProps>`
    display: none;

    @media (max-width: 1024px) {
      color: ${({ $textColor }) => $textColor || "black"};
      display: block;
      position: absolute;
      top: 10%;
      right: 2%;
      transform: translate(-50%, -50%);
      z-index: 1000;
    }

    @media (max-width: 500px) {
      right: -6%;
    }
  `,

  ContainerMenu: styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    padding: 68px 72px 26px 12px;
  `,

  MenuTitle: styled.div`
    font-weight: 800;
    font-size: 25px;
  `,

  FooterDescription: styled.div`
    font-weight: 500;
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 20px;
  `,

  FooterButtonMenu: styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    padding: 16px 9px;
    font-size: 15px;
    background-color: #202e42;
    color: #b9a883;
    border: none;
    cursor: pointer;
  `,

  HeaderMenuButton: styled.button<{ $isActive: boolean }>`
    background: none;
    color: #202e42;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-weight: 500;
    z-index: 1001;
  `,

  HeaderMenuButtonTwo: styled.button<{ $isActive: boolean }>`
    background: none;
    color: #202e42;
    border: none;
    cursor: pointer;
    font-weight: 500;
    z-index: 1001;
  `,

  Overlay: styled.div<{ $isVisible: boolean }>`
    display: ${({ $isVisible }) => ($isVisible ? "block" : "none")};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
  `,

  HeaderDropdown: styled.div<{ $isVisible: boolean }>`
    @media (max-width: 1024px) {
      position: fixed;
      top: -170%;
      right: ${({ $isVisible }) =>
        $isVisible ? "-40px" : "-300px"}; /* Начальное положение за экраном */
      width: 182px; /* Ширина меню */
      height: 3137px;
      background-color: #fff;
      box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
      z-index: 1001;
      transition: right 0.3s ease; /* Анимация появления */
    }

    @media (max-width: 500px) {
      right: ${({ $isVisible }) => ($isVisible ? "-5px" : "-300px")};
    }
  `,

  HeaderDropdownItem: styled.div`
    cursor: pointer;
    font-weight: 700;
    font-size: 18px;
    padding: 0px 12px 14px 12px;
    text-decoration: underline;
  `,

  MenuBurger: styled.img``,

  HeaderLine: styled.div`
    width: 170px;
    height: 1px;
    background-color: #dadada;
    margin-bottom: 12px;
  `,

  HeaderIcon: styled.img`
    background-image: url(${icon1});
    background-size: contain;
    background-repeat: no-repeat;
    z-index: 1001;
    border: none;
    cursor: pointer;
    width: 24px;
    height: 24px;
  `,

  HeaderIconDoc: styled.img`
    background-image: url(${icon2});
    background-size: contain;
    background-repeat: no-repeat;
    border: none;
    cursor: pointer;
    width: 24px;
    height: 24px;
    z-index: 1001;
  `,

  HeaderIconServ: styled.img`
    background-image: url(${icon3});
    background-size: contain;
    background-repeat: no-repeat;
    border: none;
    cursor: pointer;
    width: 24px;
    height: 24px;
    z-index: 1001;
  `,

  HeaderIconTrans: styled.img`
    background-image: url(${icon4});
    background-size: contain;
    background-repeat: no-repeat;
    border: none;
    cursor: pointer;
    width: 24px;
    height: 24px;
    z-index: 1001;
  `,

  ContainerMenuIcon: styled.div`
    padding: 0px 0px 3px 15px;
    position: relative;
    z-index: 1001;
  `,

  ContainerMenuIconPast: styled.div`
    padding: 0px 0px 0px 15px;
  `,

  Line: styled.div`
    width: 170px;
    height: 1px;
    color: #202e42;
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
      margin: 0px 75px 0px 12px;
    }
  `,

  FooterDescriptionNum: styled.div`
  z-index: 1000;
  position: relative;
       display: flex;
       padding: 0px 0px 9px 0px;
       font-weight: 500;
    font-size: 15px;
    justify-content: center;
}
  `,

  // FormButton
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

  // Sceletons
  SectionSceleton: styled.section`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background-image: url(${fon});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    min-height: 100vh; /* Минимальная высота экрана */

    @media (max-width: 768px) {
      padding: 20px;
      background-size: contain;
    }
  `,

  SkeletonContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    color: rgba(255, 255, 255, 0.6); /* Серый текст */
    text-align: center;

    @media (max-width: 768px) {
      height: auto;
      padding: 20px;
    }
  `,

  SkeletonTitle: styled(SkeletonBase)`
    font-size: 32px;
    margin-bottom: 16px;

    @media (max-width: 768px) {
      font-size: 24px;
      margin-bottom: 12px;
    }
  `,

  SkeletonSubtitle: styled(SkeletonBase)`
    font-size: 20px;
    margin-bottom: 12px;

    @media (max-width: 768px) {
      font-size: 18px;
      margin-bottom: 10px;
    }
  `,

  SkeletonDescription: styled(SkeletonBase)`
    width: 300px;
    height: 16px;
    border-radius: 8px;
    margin-bottom: 12px;

    @media (max-width: 768px) {
      width: 250px;
      height: 14px;
      margin-bottom: 10px;
    }
  `,
};
