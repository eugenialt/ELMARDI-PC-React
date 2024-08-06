import styled from "styled-components";

export const StyledSlideBar = {
    SlideBarContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 90px;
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

  SlidebarImageContainer: styled.div``,

  SlidebarImageTitle: styled.div``,

  SideBar: styled.div``,

  SlidebarImage: styled.img``,

  Button: styled.button`
  background-color: #202E42;
    color: #B9A883;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 1.5rem;
    font-weight: 500;
    margin-bottom: 7px;
  `,

};  