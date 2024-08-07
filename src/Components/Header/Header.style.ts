import styled from "styled-components";

interface HeaderContainerProps {
  textColor?: string;
}

export const StyledHeader = {
  HeaderSection: styled.section`
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
  
  `,

 HeaderContainer :styled.div<HeaderContainerProps>`
  color: ${({ textColor }) => textColor || 'black'};
    position: absolute; 
    top: 0;
    left: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 50px 90px; 
    gap: 25px;
    
  `,

  HeaderLogoText: styled.div`
   font-size: 50px;
    cursor: pointer;
    font-weight: 600;
  `,

  HeaderLogo: styled.img`
    cursor: pointer;
    width: 50px;
    height: 50px;
  `,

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
