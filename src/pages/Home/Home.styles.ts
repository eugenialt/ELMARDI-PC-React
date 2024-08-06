import styled from "styled-components";
import homeBackground from "../../assets/HomeBackground.png";

export const StyledHome = {
  Section: styled.section`
    color: #fafafa;
    position: relative;
    height: 100vh;
  `,
  HomeContainer: styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${homeBackground});
    background-size: cover;
    background-position: center;
    z-index: -1;
  `,

  HomeBlock: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    line-height: 1;
    padding: 50px 0 0 0;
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

  HomeLine: styled.img`
  `,
};
