import styled from "styled-components";

export const StyledСustomsRepresentative = {
  CustomSection: styled.section`
    padding: 160px 110px 35px 110px;

    @media (max-width: 990px) {
      padding: 160px 10px 22px 10px;}
  `,

  CustomContainer: styled.div`
    display: flex;
    gap: 20px;
    margin-bottom: 30px;

    @media (max-width: 990px) {
     display: block;
    }
  `,

  CustomTextContainer: styled.div``,

  AboutLogo: styled.img`
    width: 600px;
    height: auto;
    flex: 1;

    @media (max-width: 1200px) {
      width: 0px  ;
      height: auto;
    }
  `,

  AboutDescription: styled.div`
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 15px;
  `,

  CustomerTitle: styled.div`
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 15px;
  `,

  LineTextContainer: styled.div`
    display: flex;
    gap: 20px;
  `,

  LineTextDescription: styled.div`
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  `,

  Line: styled.img`
    width: 30px;
  `,

  // -- Section with dark blue background --

  CustomSectionBack: styled.section`
    background-color: #202e42;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    color: #b9a883;
    padding: 40px 110px;
  `,

  CustomImage: styled.img`
    width: 600px;
    height: auto;
  `,

  CustomTitle: styled.div`
    font-weight: 700;
    margin-bottom: 30px;
    font-size: 2rem;
  `,

  CustomBackDescription: styled.div`
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 20px;
    width: 94%;
  `,

  CustomerButton: styled.button`
    position: absolute;
    color: #202e42;
    font-size: 17px;
    background-color: #b9a883;
    padding: 5px 20px;
    cursor: pointer;
    border: none;
    font-weight: 700;
  `,

  WrapperIcon: styled.div`
    gap: 10px;
    display: flex;
    align-items: center;
  `,

  AboutBlockIcon: styled.img`
    width: 25px;
    height: 25px;
  `,

  TelefonNumber: styled.div`
    display: block;
    margin-top: 0;
  `,

  WrapperText: styled.div`
    display: block;
  `,

  AboutBlockDescription: styled.p`
    font-size: 1.2rem;
    font-weight: 400;
    display: block;
    margin-bottom: 0;
  `,

  CustomContainerIcon: styled.div`
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
    flex-direction: column-reverse;
    flex-wrap: wrap;
    align-content: center;
  `,

  //   -- Section with white background --

  CustomSectionBackWhite: styled.section`
    background-color: white;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    color: #202e42;
    padding: 50px 110px;
  `,

  CustomerButtonWhite: styled.button`
    position: absolute;
    color: #b9a883;
    font-size: 17px;
    background-color: #202e42;
    padding: 5px 20px;
    cursor: pointer;
    border: none;
    font-weight: 700;
  `,

  CustomBackDescriptionPunkt: styled.div`
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  `,
};
