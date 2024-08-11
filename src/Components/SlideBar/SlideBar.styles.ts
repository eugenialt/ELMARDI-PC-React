import styled from "styled-components";

export const StyledSlideBar = {
  SlideBarContainer: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 90px;

    @media (max-width: 1024px) {
      padding: 25px 20px;
      margin-bottom: 0px;
    }

    @media (max-width: 680px) {
      padding: 0px 20px;
      margin-bottom: 0px;
    }
  `,

  SlideBarWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  SlideBarTitle: styled.div`
       font-size: 40px;
    font-weight: 900;
    text-align: center;
    color: black;
    margin: 0 20px;

    @media (max-width: 990px) {
       padding: 30px 0 30px;

    }

    @media (max-width: 480px) {
      font-size: 25px;
      margin: 0 3px;
    }
  `,

  SlideLine: styled.div`
    flex-grow: 1;
    height: 1px;
    background-color: black;

    @media (max-width: 1990px) {
      width: 37rem;
}

    @media (max-width: 1500px) {
      width: 30rem;}

    @media (max-width: 1200px) {
      width: 21rem;}


    @media (max-width: 1024px) {
      width: 200px;
    }

    @media (max-width: 680px) {
      width: 72px;
              margin: 0 10px;

    }

    @media (max-width: 460px) {
        width: 65px;
        margin: 0 10px;
    }
        @media (max-width: 400px) {
        width: 32px;

    }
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
                 width: 90vw;
            height: 59vh;
        
      }

      @media (max-width: 400px) {
                   width: 90vw;
            height: 45vh;
      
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

     @media (max-width: 990px) {
      font-size: 0.7rem;}
      padding: 8px 20px;
  `,
};
