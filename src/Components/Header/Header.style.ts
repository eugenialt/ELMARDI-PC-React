import styled from "styled-components";

interface HeaderContainerProps {
  textColor?: string;
}

interface NavItemProps {
  isActive?: boolean;
}

interface HeaderButtonProps {
  textColor?: string;
  bgColor?: string;
}

interface HeaderLineProps {
  lineColor?: string;
}

export const StyledHeader = {
  HeaderSection: styled.section`
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
  `,

  ContainerLogo: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;`,
  
  HeaderContainer: styled.div<HeaderContainerProps>`
    color: ${({ textColor }) => textColor || "black"};
    position: absolute;
    top: 10%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 50px 75px;
    gap: 25px;

    @media (min-width: 1700px) and (max-width: 1999px) {
      padding: 50px;
      gap:73px;
    }

    @media (max-width: 1440px) {
      padding: 30px 45px;
      width: 70%;
      justify-content: space-between;
    }

    @media (max-width: 1024px) {
      display: flex;
      justify-content: flex-start;s
    }

    @media (max-width: 768px) {
      padding: 30px 20px; 
      width:  80%;
    }
  `,

  HeaderLogoText: styled.div`
    font-size: 50px;
    cursor: pointer;
    font-weight: 600;

    @media (max-width: 768px) {
      font-size: 40px;
    }

    @media (max-width: 480px) {
      font-size: 30px;
    }
  `,

  HeaderLogo: styled.img`
    cursor: pointer;
    width: 50px;
    height: 50px;

    @media (max-width: 1024px) {
      width: 40px;
      height: 40px;
    }

    @media (max-width: 768px) {
      width: 40px;
      height: 40px;
    }

    @media (max-width: 480px) {
      width: 30px;
      height: 30px;
    }
  `,

   HeaderLine: styled.div<HeaderLineProps>`
    width: 23rem;
    height: 1px;
    background-color: ${({ lineColor }) => lineColor || '#fff'};

    @media (max-width: 1440px) {
      display: none;
      
    }
    @media (max-width: 1024px) {
      display: none;
    }

    @media (max-width: 768px) {
      width: 18rem;
    }

    @media (max-width: 480px) {
      width: 12rem;
    }
  `,

  HeaderServices: styled.div<NavItemProps>`
    font-size: 24px;
    cursor: pointer;
    position: relative;

    ${({ isActive }) =>
      isActive &&
      `
        &::after {
          content: "";
          display: block;
          width: 100%;
          height: 2px;
          background-color: #000; 
          position: absolute;
          bottom: -1px;
          left: 0;
        }
    `}
    @media (max-width: 1024px) {
      display: none;
    }

    @media (max-width: 768px) {
      font-size: 16px;
    }

    @media (max-width: 480px) {
      font-size: 14px;
    }
  `,

  HeaderAbout: styled.div<NavItemProps>`
    font-size: 24px;
    cursor: pointer;
    position: relative;

    ${({ isActive }) =>
      isActive &&
      `
        &::after {
          content: "";
          display: block;
          width: 100%;
          height: 2px;
          background-color: #000;
          position: absolute;
          bottom: -1px;
          left: 0;
        }
    `}

    @media (max-width: 1024px) {
      display: none;
    }

    @media (max-width: 768px) {
      font-size: 16px;
    }

    @media (max-width: 480px) {
      font-size: 14px;
    }
  `,

  HeaderNumber: styled.div`
    font-size: 24px;
    cursor: pointer;

    @media (max-width: 1024px) {
      display: none;
    }

    @media (max-width: 768px) {
      font-size: 16px;
    }

    @media (max-width: 480px) {
      font-size: 14px;
    }
  `,

  HeaderButton: styled.button<HeaderButtonProps>`
    background-color: ${({ bgColor }) => bgColor || '#fafafa'};
    color: ${({ textColor }) => textColor || '#202e42'};
    border: 1px solid #fff;
    cursor: pointer;
    padding: 10px 20px;
    font-weight: 500;
     position: relative;
  overflow: hidden; /* Для обрезки размытого фона */
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
 
    backdrop-filter: blur(1px); /* Размытие фона */
    z-index: -1;
  } 
    @media (max-width: 1024px) {
      display: none;
    }

    @media (max-width: 768px) {
      padding: 8px 16px;
    }

    @media (max-width: 480px) {
      padding: 6px 12px;
      font-size: 14px;
    }
  `,

  IconMenu: styled.img``,

  HeaderMenu: styled.div<HeaderContainerProps>`
    display: none; /* По умолчанию скрыть меню */

    @media (max-width: 1024px) {
      color: ${({ textColor }) => textColor || "black"};
      display: block;
      position: absolute;
      top: 10%;
      right: -3%;
      transform: translate(-50%, -50%);
    }
  `,

  MenuTitle: styled.div`
    font-weight: 800;
    font-size: 25px;
  `,

  FooterDescription: styled.div`
    font-weight: 600;
    font-size: 20px;
  `,

  HeaderMenuButton: styled.button`
    background: none;
    color: #202e42;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-weight: 500;
  `,

  HeaderDropdown: styled.div<{ isVisible: boolean }>`
    display: ${({ isVisible }) => (isVisible ? "block" : "none")};
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #fff;
    border: 1px solid #ddd;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    min-width: 150px;
    padding: 106px 10px;
  `,

  HeaderDropdownItem: styled.div`
    padding: 10px;
    cursor: pointer;

    font-weight: 800;
    font-size: 25px;
    &:hover {
      background-color: #f0f0f0;
    }
  `,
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

};
