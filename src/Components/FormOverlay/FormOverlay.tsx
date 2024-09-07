import { StyledFormOverlay as S } from "./FormOverlay.styles";
import { useState } from "react";
import fonOverlay from "../../assets/home/modalPage2.svg";
import fonOverlay2 from "../../assets/home/modalPage.svg";

export const FormOverlay = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Выберите услугу");
  const [checked, setChecked] = useState(false);
  const [, setIsSubmitted] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isThankYouVisible, setIsThankYouVisible] = useState(false);
  const [formData, setFormData] = useState({
    фамилия: "",
    имя: "",
    отчество: "",
    почта: "",
    телефон: "",
    услуга: "",
  });
  const Checkbox = ({ checked, onChange }: any) => (
    <S.CheckboxContainerCheck>
      <S.HiddenCheckboxCheck checked={checked} onChange={onChange} />
      <S.Checkbox checked={checked} onClick={onChange}>
        <svg width="18" height="18" viewBox="0 0 20 20">
          <polyline
            points="20 6 9 17 4 12"
            stroke="#B9A883"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </S.Checkbox>
    </S.CheckboxContainerCheck>
  );

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    setIsSubmitted(true);
    setIsFormVisible(false);
    setIsThankYouVisible(true);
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

  const closeForm = () => {
    setIsFormVisible(false); // Закрываем форму
    setFormData({
      фамилия: "",
      имя: "",
      отчество: "",
      почта: "",
      телефон: "",
      услуга: "",
    }); // Очищаем данные формы
    setChecked(false); // Сбрасываем чекбокс
    setSelectedOption("Выберите услугу"); // Сбрасываем dropdown
  
    // Прокручиваем страницу к началу
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Плавная прокрутка
    });
  
    // Перезагружаем страницу через небольшой таймаут, чтобы скролл успел выполниться
    setTimeout(() => {
      window.location.reload();
    }, 700); // 500ms задержка перед перезагрузкой
  };

  return (
    <S.FormContainer>
       {isFormVisible && !isThankYouVisible && (
        <>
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
          <S.Form onSubmit={submitHandler}>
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
                placeholder="Введите свою почту"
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
                placeholder="Введите свой номер"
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
                    <S.ListItem
                      onClick={() => selectOption("Складские услуги")}
                    >
                      Складские услуги
                    </S.ListItem>
                    <S.ListItem
                      onClick={() => selectOption("Транспортные услуги")}
                    >
                      Транспортные услуги
                    </S.ListItem>
                  </S.DropdownList>
                )}
              </S.DropdownContainer>

              <S.FormFlexContainerCheckbox>
                <Checkbox
                  checked={checked}
                  onChange={() => setChecked(!checked)}
                />
                <S.FormTextCheckbox>
                  Я согласен с Условиями обработки персональных данных
                </S.FormTextCheckbox>
              </S.FormFlexContainerCheckbox>
            </S.FormFlexContainer>

            <S.FormFlexContainerButton>
              <S.SubmitButton type="submit">ОСТАВИТЬ ЗАЯВКУ</S.SubmitButton>
            </S.FormFlexContainerButton>
          </S.Form>
        </>
      )}

      {isThankYouVisible && (
        <S.SuccessOverlay>
          <S.Fon src={fonOverlay}></S.Fon>
          <S.FonTelefon src={fonOverlay2}></S.FonTelefon>
          <S.SuccessMessage></S.SuccessMessage>
          <S.CloseButton onClick={closeForm}>НА ГЛАВНУЮ</S.CloseButton>
        </S.SuccessOverlay>
      )}
    </S.FormContainer>
  );
};
