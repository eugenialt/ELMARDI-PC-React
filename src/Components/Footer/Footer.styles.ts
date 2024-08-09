import styled from "styled-components";

export const StyledFooter = {
  Container: styled.div`
    margin-top: auto; /* Это обеспечит, что footer всегда будет внизу */
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 60px 30px;
    color: #202e42;
  `,

  Footer: styled.footer`
  display: flex;
    flex-direction: column;
     `,

  FooterContainer: styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-wrap: wrap;
    flex-direction: row;
    justify-content: space-between;
  `,

  FooterLogo: styled.img`
    cursor: pointer;
    width: 360px;
    height: 200px;
    margin-right: 17px;
  `,

  FooterBlock: styled.div`
    display: flex;
    flex-direction: column;
    margin-right: 20px;
  `,

  IconTextWrapper: styled.div`
    display: flex;
    align-items: center;
    margin: 5px 0;
  `,

  FooterTitle: styled.div`
    font-weight: 600;
    font-size: 22px;
    margin-bottom: 10px;
  `,

  FooterDescription: styled.div`
    line-height: 1.5;
    font-size: 20px;
    cursor: pointer;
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
  `,

  IconMail: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconInstagram: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconPlace: styled.img`
    width: 17px;
    height: 17px;
  `,

  IconHome: styled.img`
    position: absolute;
    right: 3%;
    transform: translateX(-50%);
    width: 50px;
    height: 50px;
    cursor: pointer;
  `,
};
