import styled from "styled-components";

export const StyledFormOverlay = {
  // FormButton

  FormContainer: styled.div`
    background: white;
    border-radius: 10px;
    width: 627px;
    height: 860px;
  `,

  HeaderForm: styled.header`
    height: 162px;
    background-color: #202e42;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #b9a883;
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
  `,

  TextDescription: styled.div`
    font-size: 21px;
  `,
  FormTitle: styled.div`
    font-size: 27px;
    font-weight: 700;
  `,
  Form: styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 24px 127px 24px 128px;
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
  `,

  Input: styled.input`
    border: none;
    border-bottom: 1px solid #efefef;
    font-size: 18px;
    color: #202e42;
    padding: 3px;
  `,

  DropdownContainer: styled.div`
    position: relative;
    width: 100%;
    color: #202e42;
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
    position: absolute;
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

   CheckboxContainer : styled.div`
  display: inline-block;
  vertical-align: middle;
`,

 Icon : styled.svg`
  fill: none;
  stroke: white;
  stroke-width: 2px;
`,

 HiddenCheckbox : styled.input.attrs({ type: 'checkbox' })`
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

 StyledCheckbox :styled.div<{ checked: boolean }>`
  display: inline-block;
  width: 20px;
  height: 20px;
  background: ${props => (props.checked ? 'blue' : 'lightgray')};
  border-radius: 3px;
  transition: all 150ms;
  border: 2px solid ${props => (props.checked ? 'blue' : 'gray')};

  input:focus + & {
    box-shadow: 0 0 0 3px pink;
  }

  svg {
    visibility: ${props => (props.checked ? 'visible' : 'hidden')};
  }

`,


SubmitButton: styled.button``,

Checkbox: styled.div<{ checked: boolean }>``,
};