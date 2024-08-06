import styled from "styled-components";

export const StyledHeader = {
  HeaderContainer: styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 60px 90px;
    color: #fff;
  `,

  HeaderLogo: styled.img`
  cursor: pointer;
  ` ,

  HeaderLine: styled.div`
    width: 23rem;
    height: 1px;
    background-color: #fff;
  `,

  HeaderServices: styled.div`
    font-size: 18px;
    cursor: pointer;
  `,

  HeaderAbout: styled.div`
    font-size: 18px;
    cursor: pointer;
  `,

  HeaderNumber: styled.div`
    font-size: 18px;
    cursor: pointer;
  `,

  HeaderButton: styled.button`
    background-color: #fafafa;
    color: #202e42;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-weight: 500;
  `,
};
