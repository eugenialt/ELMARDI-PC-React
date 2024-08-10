import { StyledHome as S } from "./Home.styles";
import line from "../../assets/line.svg";
import { SlideBar } from "../../Components/SlideBar/SlideBar";
import line3 from "../../assets/section3/line3.svg";
import img1 from "../../assets/section3/img1.svg";
import img2 from "../../assets/section3/img2.svg";
import img3 from "../../assets/section3/img3.svg";
import { Header } from "../../Components/Header/Header";

export const Home = () => {
  return (
    <>
    <Header textColor="white" />
      <S.Section>
        <S.HomeContainer>
          <S.HomeBlock>
            <S.HomeTitle>ELMARDI</S.HomeTitle>
            <S.HomeSubtitle>профессиональные таможенные услуги</S.HomeSubtitle>
            <S.HomeDescription>
              Мы обеспечиваем надежное и эффективное решение всех вопросов,
              связанных с таможенным оформлением товаров.
            </S.HomeDescription>
            <S.HomeButton>КОНСУЛЬТАЦИЯ</S.HomeButton>
            <S.HomeLine src={line}></S.HomeLine>
          </S.HomeBlock>
        </S.HomeContainer>
      </S.Section>

      <S.Section>
        <SlideBar />
      </S.Section>

      <S.SectionLitle>
        <S.Title>ПОЧЕМУ ВЫБИРАЮТ НАС?</S.Title>
      </S.SectionLitle>

      <S.SectionBig>
        <S.FlexContainer>
          <S.FlexItem>
            <S.FLexLineBox>
              <S.LineTextContainer>
              <S.Line3 src={line3}></S.Line3>
              <S.Title>ПРОФЕССИОНАЛИЗМ</S.Title>
              </S.LineTextContainer>
            </S.FLexLineBox>
            <S.PunktDescription>
              Высококвалифицированные сотрудники
            </S.PunktDescription>
            <S.PunktDescription>Опыт работы более 10 лет </S.PunktDescription>
            <S.PunktDescription>
              Оперативное выполнение всех задач
            </S.PunktDescription>
          </S.FlexItem>
          <S.FlexItemImage src={img1}></S.FlexItemImage>
        </S.FlexContainer>

        <S.FlexContainer>
          <S.FlexItemImageTwo src={img2}></S.FlexItemImageTwo>
          <S.FlexItem>
          <S.LineTextContainer>
            <S.Line3 src={line3}></S.Line3>
            <S.Title>ЭФФЕКТИВНОСТЬ</S.Title>
            </S.LineTextContainer>
            <S.PunktDescription>
              Снижение нагрузки на бухгалтера и отдел кадров{" "}
            </S.PunktDescription>
            <S.PunktDescription>
              Сокращение личной ответсвенности
            </S.PunktDescription>
            <S.PunktDescription>
              Нет необходимости набирать целый штаб сотрудников
            </S.PunktDescription>
          </S.FlexItem>
        </S.FlexContainer>

        <S.FlexContainer>
          <S.FlexItem>
            <S.FLexLineBox>
              <S.LineTextContainer>
              <S.Line3 src={line3}></S.Line3>
              <S.Title>ЭКОНОМИЯ </S.Title>
              </S.LineTextContainer>
            </S.FLexLineBox>
            <S.PunktDescription>
              Снижение затрат по выплате заработной платы
            </S.PunktDescription>
            <S.PunktDescription>Отсутсвие выплат сторонним</S.PunktDescription>
            <S.TextP>организациям и лицензионных сборов</S.TextP>
          </S.FlexItem>
          <S.FlexItemImage src={img3}></S.FlexItemImage>
        </S.FlexContainer>
      </S.SectionBig>

      <S.SectionChoise>
        <S.ContainerChoice>
          <S.TitleChoise>
            РАСКРОЙ ГРАНИЦЫ С НАМИ: ТАМОЖЕННЫЕ УСЛУГИ С ИННОВАЦИОННЫМ ПОДХОДОМ
          </S.TitleChoise>
          <S.HomeButton>КОНСУЛЬТАЦИЯ</S.HomeButton>
        </S.ContainerChoice>
      </S.SectionChoise>
    </>
  );
};
