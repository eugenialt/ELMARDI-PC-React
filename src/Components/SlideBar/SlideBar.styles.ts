import styled from "styled-components";

export const StyledSlideBar = {
  SlideBarContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 90px;

    @media (max-width: 1024px) {
      padding: 25px 20px;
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

  SlidebarImage: styled.img`
    width: 100%;
    height: 80vh;

    object-fit: cover; /* Подгоняет изображение под размеры контейнера, сохраняя пропорции */

    @media (max-width: 1024px) {
      width: 100%;
      height: 100vh;
      object-fit: cover; /* Подгоняет изображение под размеры контейнера, сохраняя пропорции */
      z-index: -1;

      @media (max-width: 680px) {
        width: 92vw;
        height: 78vh;
      }

      @media (max-width: 400px) {
                  width: 90vw;
            height: 49vh;
      }

    }
  `,

  Button: styled.button`
    background-color: #202e42;
    color: #b9a883;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 1.5rem;
    font-weight: 500;
    margin-bottom: 7px;
  `,
};
