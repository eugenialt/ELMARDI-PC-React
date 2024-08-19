import { StyledFormOverlay as S } from "./FormOverlay.styles";
import { useState } from "react";
export const FormOverlay = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Выберите услугу");
  const [checked, setChecked] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const selectOption = (option: any) => {
    setSelectedOption(option);
    setIsOpen(false);
  };
  interface CheckboxProps {
    checked: boolean;
    onChange: () => void;
  }
  
  const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange }) => (
   <S.CheckboxContainer>
      <S.HiddenCheckbox checked={checked} onChange={onChange}  />
      <S.StyledCheckbox checked={checked}>
        <S.Icon viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12" />
        </S.Icon>
      </S.StyledCheckbox>
    </S.CheckboxContainer>
  );
  
  return (
    <S.FormContainer>
      <S.HeaderForm>
        <S.FlexToLineContainer>
          <S.Line></S.Line>
          <S.FormTitle>КОНСУЛЬТАЦИЯ</S.FormTitle>
          <S.Line></S.Line>
        </S.FlexToLineContainer>
        <S.TextDescription>
          заполните анкету для оформления заявки
        </S.TextDescription>
      </S.HeaderForm>
      <S.Form>
        <S.FormFlexContainer>
          <S.FormTextTitle>Фамилия</S.FormTextTitle>
          <S.Input type="text" placeholder="Введите свою фамилию" />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Имя</S.FormTextTitle>
          <S.Input type="text" placeholder="Введите свою фамилию" />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Отчество</S.FormTextTitle>
          <S.Input type="text" placeholder="Введите свою фамилию" />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Электронная почта</S.FormTextTitle>
          <S.Input
            type="text"
            placeholder="Введите адрес своей электронной почты"
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Номер телефона</S.FormTextTitle>
          <S.Input type="text" placeholder="Введите свой номер телефона" />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Услуга</S.FormTextTitle>
          <S.DropdownContainer>
            <S.DropdownHeader onClick={toggleDropdown}>
              {selectedOption}
            </S.DropdownHeader>
            {isOpen && (
              <S.DropdownList>
                <S.ListItem onClick={() => selectOption("Таможенный представитель")}>
                Таможенный представитель
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Документации")}>
                Документации
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Складские услуги")}>
                Складские услуги
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Складские услуги")}>
                Транспортные услуги
                </S.ListItem>
              </S.DropdownList>
            )}
          </S.DropdownContainer>

          <Checkbox
      checked={checked}
      onChange={() => setChecked(!checked)}
    />

        </S.FormFlexContainer>
      </S.Form>
    </S.FormContainer>
  );
};
