import styled from "styled-components";
import foto2 from "../../assets/CustomerSection/oto2-2.svg";
import fotoDock from "../../assets/DocumentsPage/oto2-2.svg";
import fotoTwo from "../../assets/Transport/foto1.svg";


export const StyledСustomsRepresentative = {
  CustomSection: styled.section`
    padding: 160px 110px 35px 110px;

    @media (max-width: 990px) {
      padding: 0;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 170px 263px 0px 263px;
    }
  `,

  CustomContainer: styled.div`
    display: flex;
    gap: 45px;
    margin-bottom: 30px;

    @media (max-width: 990px) {
      display: block;
    }
  `,

  CustomTextContainer: styled.div`
    @media (max-width: 990px) {
      padding: 0px 25px 0px 25px;
    }

    @media (max-width: 400px) {
      padding: 0px 5px 0px 5px;
    }
  `,

  AboutLogo: styled.img`
    width: 547px;
    height: auto;
    // width: 90%;

    @media (max-width: 980px) {
      display: none;
    //   // width: 370px;
    //   width: 90%;
    //   height: 53px;
    //   object-fit: cover;
    //   background-size: cover;
    //   padding: 129px 25px 36px 25px;
    // }
    // @media (max-width: 470px) {
    //   display: block;
    //   // width: 370px;
    //   width: 90%;
    //   height: 53px;
    //   object-fit: cover;
    //   background-size: cover;
    //   padding: 129px 25px 36px 25px;
    // }

    // @media (max-width: 400px) {
    //   display: block;
    //   // width: 340px;
    //   width: 90%;
    //   height: 53px;
    //   object-fit: cover;
    //   background-size: cover;
    //   padding: 129px 11px 36px 11px;
    // }

    // @media (max-width: 400px) {
    //   // width: 328px;
    //   width: 90%;
    // }
  `,

  AboutLittleLogo: styled.img`
    display: none;

    @media (max-width: 980px) {
      display: block;
      width: 86%;
      padding: 129px 25px 36px 25px;
    }
  `,

  AboutDescription: styled.div`
    font-size: 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 15px;

    @media (max-width: 680px) {
      font-size: 18px;
    }

    @media (max-width: 400px) {
      padding: 0px 15px;
      font-size: 16px;
    }
  `,

  CustomerTitle: styled.div`
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 15px;

    @media (max-width: 680px) {
      justify-content: center;
      display: flex;
      align-items: center;
      font-size: 21px;
    }

    @media (max-width: 400px) {
      font-size: 20px;
    }
  `,

  LineTextContainer: styled.div`
    display: flex;
    gap: 20px;

    @media (max-width: 400px) {
      padding: 0px 15px;
    }
  `,

  LineTextDescription: styled.div`
    font-size: 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    @media (max-width: 680px) {
      font-size: 18px;
    }

    @media (max-width: 400px) {
      font-size: 16px;
    }
  `,

  LineTextDescriptionOff: styled.div`
   font-size: 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 70%;

    @media (max-width: 680px) {
      font-size: 18px;
    }

    @media (max-width: 400px) {
      font-size: 16px;
    }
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

    @media (max-width: 990px) {
      padding: 36px 0px 17px 0px;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 50px 263px;
    }
  `,

  CustomImageTwo: styled.img`
    width: 600px;
    height: auto; 

    @media (max-width: 640px) {
      display: none;
    }
  `,

  CustomImage: styled.img`
    width: 600px;
    height: auto;

    @media (max-width: 640px) {
      object-fit: cover;
      width: 100%;
      height: 81px;
      padding: 0px 0px 18px 0px;
    }
  `,

  CustomImagelittle: styled.img`
    display: none;
    @media (max-width: 980px) {
      display: block;
      object-fit: cover;
      width: 100%;
      height: 81px;
      padding: 0px 0px 18px 0px;
    }
  `,

  CustomImageLast: styled.img`
    width: 600px;
    height: auto;

    @media (max-width: 980px) {
      display: none;
    }
  `,

  CustomTitle: styled.div`
    font-weight: 700;
    margin-bottom: 30px;
    font-size: 2rem;

    @media (max-width: 680px) {
      font-size: 21px;
    }

    @media (max-width: 400px) {
      font-size: 20px;
    }

    @media (max-width: 330px) {
      font-size: 16px;
    }
  `,

  CustomBackDescription: styled.div`
    font-size: 24px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 20px;
    width: 94%;

    @media (max-width: 680px) {
      font-size: 15px;
    }

    @media (max-width: 400px) {
      padding: 0px 15px;
    }
  `,

  CustomerButton: styled.button`
    position: absolute;
    color: #202e42;
    font-size: 18px;
    background-color: #b9a883;
    padding: 10px 20px;
    cursor: pointer;
    border: none;
    font-weight: 900;

    @media (max-width: 680px) {
      width: 114px;
      height: 27px;
      font-size: 12px;
      padding: 0px;
    }

    @media (max-width: 400px) {
      margin: 0px 15px;
    }
  `,

  WrapperIcon: styled.div`
    position: relative;
    gap: 3px;
    margin-left: 106px;
    display: flex;
    align-items: center;
  `,

  AboutBlockIcon: styled.img`
    position: absolute;
    top: 21px;
    width: 18px;
    height: 18px;

    @media (max-width: 680px) {
    left: -19px;
    top: 16px;
    }
  `,

  TelefonNumber: styled.div`
    display: block;
    margin-top: 0;
    font-size: 24px;

    @media (max-width: 680px) {
      font-size: 15px;
    }
  `,

  WrapperText: styled.div`
    display: block;
  `,

  AboutBlockDescription: styled.p`
    font-size: 18px;
    font-weight: 400;
    display: flex;
    justify-content: center;
    margin-bottom: 0;

    @media (max-width: 680px) {
      font-size: 15px;
    }
  `,

  CustomContainerIcon: styled.div`
    display: flex;
    gap: 10px;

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

    @media (max-width: 990px) {
      padding: 36px 0px 0px 0px;
    }

    @media (min-width: 1560px) and (max-width: 1999px) {
      padding: 50px 263px;
    }
  `,

  CustomerButtonWhite: styled.button`
    position: absolute;
    color: white;
    font-size: 18px;
    background-color: #202e42;
    padding: 10px 20px;
    cursor: pointer;
    border: none;
    font-weight: 700;

    @media (max-width: 680px) {
      width: 114px;
      height: 27px;
      font-size: 12px;
      padding: 0px;
    }

    @media (max-width: 400px) {
      margin: 0px 15px;
    }
  `,

  CustomBackDescriptionPunkt: styled.div`
    font-size: 1.3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;

    @media (max-width: 680px) {
      font-size: 15px;
    }

    @media (max-width: 400px) {
      padding: 0px 15px;
    }
  `,

  AboutBlockIconEmailblue: styled.div`
    @media (max-width: 640px) {
      background-image: url(${foto2});
      object-fit: cover;
      background-size: 100%;
      width: 100%;
      height: 81px;
      margin-bottom: 18px;
    }
  `,

  AboutBlockIconTransport: styled.div`
    @media (max-width: 640px) {
      background-image: url(${fotoTwo});
      object-fit: cover;
      background-size: 100%;
      width: 100%;
      height: 81px;
      margin-bottom: 18px;
    }
  `,

  AboutBlockIconEmailDock: styled.div`
    @media (max-width: 640px) {
      background-image: url(${fotoDock});
      object-fit: cover;
      background-size: 100%;
      width: 100%;
      height: 81px;
      margin-bottom: 18px;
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
