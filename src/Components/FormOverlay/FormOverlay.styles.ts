import styled from "styled-components";
export const StyledFormOverlay = {
  // FormButton

  FormContainer: styled.div`
    position: relative;
    background: white;
    border-radius: 10px;
    width: 627px;
    height: 860px;

    @media (max-width: 1440px) {
      height: 780px;
    }

    @media (max-width: 1400px) {
    height: 720px;
    }

    @media (max-width: 990px) {
      width: 340px;
      height: 561px;
    }
  `,

  HeaderForm: styled.header`
    height: 162px;
    background-color: #202e42;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #b9a883;

   @media (min-width: 900px) and (max-width: 1400px) {
    height: 102px;
    }
    @media (max-width: 990px) {
      height: 73px;
    }
  `,

  FlexToLineContainer: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 13px;
  `,

  Line: styled.div`
    flex-grow: 1;
    height: 2px;
    background-color: #b9a883;
    width: 137px;

    @media (max-width: 990px) {
      display: none;
    }
  `,

  TextDescription: styled.div`
    font-size: 21px;

    @media (max-width: 990px) {
      font-size: 15px;
    }
  `,
  FormTitle: styled.div`
    font-size: 27px;
    font-weight: 700;

    @media (max-width: 990px) {
      font-size: 18px;
    }
  `,
  Form: styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 24px 127px 24px 128px;

    @media (max-width: 990px) {
      font-size: 18px;
      padding: 18px 51px 35px 50px;
    }
  `,

  FormFlexContainer: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 15px;
  `,

  FormTextTitle: styled.div`
    color: black;
    font-size: 27px;

    @media (max-width: 990px) {
      font-size: 18px;
      font-weight: 800;
    }
  `,

  Input: styled.input`
    border: none;
    border-bottom: 1px solid #efefef;
    font-size: 18px;
    color: #202e42;
    padding: 3px;

    @media (max-width: 990px) {
      font-size: 15px;
    }
  `,

  DropdownContainer: styled.div`
    position: relative;
    width: 100%;
    color: #202e42;

    @media (max-width: 990px) {
      font-size: 15px;
    }
  `,

  DropdownHeader: styled.div`
    padding: 3px;
    border: none;
    border-bottom: 1px solid #efefef;
    cursor: pointer;
    background-color: #fff;
    color: #202e42;
  `,

  DropdownList: styled.ul`
    margin: 0;
    padding: 0;
    list-style: none;
    width: 100%;
    border: none;
    z-index: 1000;
  `,

  ListItem: styled.li`
    padding: 8px;
    cursor: pointer;
    color: #202e42;
    border-bottom: 1px solid #efefef;
    &:hover {
      background-color: #f0f0f0;
    }
  `,

  // Checkbox

  CheckboxContainer: styled.div`
    display: inline-block;
    vertical-align: middle;
  `,

  Icon: styled.svg`
    fill: none;
    stroke: white;
    stroke-width: 2px;
  `,

  HiddenCheckbox: styled.input.attrs({ type: "checkbox" })`
    border: 0;
    clip: rect(0 0 0 0);
    clippath: inset(50%);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  `,

  SubmitButton: styled.button`
    background-color: #202e42;
    color: #b9a883;
    border: none;
    cursor: pointer;
    padding: 10px 20px;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 7px;
    margin-top: 7px;
    width: 208px;
    height: 47px;

    @media (max-width: 980px) {
      width: 129px;
      height: 27px;
      font-size: 12px;
      padding: 6px 9px;
    }
  `,

  FormFlexContainerCheckbox: styled.div`
    display: flex;
    justify-content: center;
    margin: 15px 0 0 0;
    gap: 6px;
  `,

  FormFlexContainerButton: styled.div`
    display: flex;
    justify-content: center;
  `,

  CheckboxContainerCheck: styled.div`
    display: inline-block;
    vertical-align: middle;
  `,

  HiddenCheckboxCheck: styled.input.attrs({ type: "checkbox" })`
    border: 0;
    clip: rect(0 0 0 0);
    clippath: inset(50%);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  `,

  Checkbox: styled.div<{ checked: boolean }>`
    display: inline-block;
    width: 18px;
    height: 18px;
    background: ${(props) => (props.checked ? "#202E42" : "white")};
    border-radius: 3px;
    transition: all 150ms;
    border: 3px solid #202e42;

    svg {
      visibility: ${(props) => (props.checked ? "visible" : "hidden")};
    }
  `,

  FormTextCheckbox: styled.div`
    color: #202e42;
    font-size: 18px;
    font-weight: 700;

    @media (max-width: 980px) {
      font-size: 12px;
    }
  `,

  SuccessOverlay: styled.div`
    background-color: none;
  `,

  Fon: styled.img`
    width: 627px;
    height: 860px;

    @media (max-width: 990px) {
      display: none;
    }
  `,

  FonTelefon: styled.img`
    display: none;

    @media (max-width: 990px) {
      display: block;
      width: 340px;
      height: 561px;
    }
  `,
  SuccessMessage: styled.div`
    z-index: 1000;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  `,

  CloseButton: styled.button`
    z-index: 1000;
    position: absolute;
    top: 543px;
    right: 232px;
    width: 160px;
    height: 47px;
    font-size: 18px;
    font-weight: 700;
    padding: 10px 20px;
    border: none;
    color: #202e42;
    font-weight: 700;
    background-color: #b9a883;
    cursor: pointer;

    @media (max-width: 980px) {
      top: 364px;
      right: 113px;
      width: 114px;
      height: 27px;
      font-size: 12px;
      padding: 6px 17px;
    }
  `,
};
