import { StyledFormOverlay as S } from "./FormOverlay.styles";
import { useState } from "react";
export const FormOverlay = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState("Выберите услугу");
    const [checked, setChecked] = useState(false);
    const [formData, setFormData] = useState({
      фамилия: "",
      имя: "",
      отчество: "",
      почта: "",
      телефон: "",
      услуга: "",
    });
  
    const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(formData);
        // axios.post('https://sheet.best/api/sheets/5a960b0a-e5b6-4934-9c59-996050335591  ', formData)
        // .then(response => {
        //   console.log(response);
        // })
      };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };
  
    const toggleDropdown = () => setIsOpen(!isOpen);
  
    const selectOption = (option: string) => {
        setSelectedOption(option);
        setFormData((prev) => ({ ...prev, услуга: option }));
        setIsOpen(false);
      };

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
      <S.Form onSubmit={submitHandler} >
        <S.FormFlexContainer>
          <S.FormTextTitle>Фамилия</S.FormTextTitle>
          <S.Input
            type="text"
            name="фамилия"
            placeholder="Введите свою фамилию"
            value={formData.фамилия}
            onChange={handleChange}
            required
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Имя</S.FormTextTitle>
          <S.Input
            type="text"
            name="имя"
            placeholder="Введите свое имя"
            value={formData.имя}
            onChange={handleChange}
            required
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Отчество</S.FormTextTitle>
          <S.Input
            type="text"
            name="отчество"
            placeholder="Введите свое отчество"
            value={formData.отчество}
            onChange={handleChange}
            required
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Электронная почта</S.FormTextTitle>
          <S.Input
            type="text"
            name="почта"
            placeholder="Введите адрес своей электронной почты"
            value={formData.почта}
            onChange={handleChange}
            required
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Номер телефона</S.FormTextTitle>
          <S.Input
            type="text"
            name="телефон"
            placeholder="Введите свой номер телефона"
            value={formData.телефон}
            onChange={handleChange}
            required
          />
        </S.FormFlexContainer>

        <S.FormFlexContainer>
          <S.FormTextTitle>Услуга</S.FormTextTitle>
          <S.DropdownContainer>
            <S.DropdownHeader onClick={toggleDropdown}>
              {selectedOption}
            </S.DropdownHeader>
            {isOpen && (
              <S.DropdownList>
                <S.ListItem
                  onClick={() => selectOption("Таможенный представитель")}
                >
                  Таможенный представитель
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Документации")}>
                  Документации
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Складские услуги")}>
                  Складские услуги
                </S.ListItem>
                <S.ListItem onClick={() => selectOption("Транспортные услуги")}>
                  Транспортные услуги
                </S.ListItem>
              </S.DropdownList>
            )}
          </S.DropdownContainer>

          <S.Checkbox checked={checked} onChange={() => setChecked(!checked)} />
        </S.FormFlexContainer>

        <S.SubmitButton type="submit">Отправить</S.SubmitButton>
      </S.Form>
    </S.FormContainer>
  );
};