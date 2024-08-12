import { StyledHome as S } from "./Home.styles";
import line from "../../assets/line.svg";
import { SlideBar } from "../../Components/SlideBar/SlideBar";
import line3 from "../../assets/section3/line3.svg";
import img1 from "../../assets/section3/img1.svg";
import img2 from "../../assets/section3/img2.svg";
import img3 from "../../assets/section3/img3.svg";
import { Header } from "../../Components/Header/Header";
import { useEffect, useState } from "react";
import profBack1 from "../../assets/home/profBack1.svg";
import profBack2 from "../../assets/home/profBack2.svg";
import profBack3 from "../../assets/home/profBack3.svg";

export const Home = () => {
    const [images, setImages] = useState({
      img1: img1,
      img2: img2,
      img3: img3,
    });
  
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth <= 990) {
          setImages({
            img1: profBack1,
            img2: profBack2,
            img3: profBack3,
          });
        } else {
          setImages({
            img1: img1,
            img2: img2,
            img3: img3,
          });
        }
      };
  
      // Initial check
      handleResize();
  
      // Attach event listener
      window.addEventListener('resize', handleResize);
  
      // Cleanup event listener
      return () => window.removeEventListener('resize', handleResize);
    }, []);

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

      <S.SectionContainer>
        <SlideBar />
      </S.SectionContainer>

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
        <S.FlexItemImage src={images.img1}></S.FlexItemImage>
      </S.FlexContainer>

      <S.FlexContainer>
        <S.FlexItemImageTwo src={images.img2}></S.FlexItemImageTwo>
        <S.FlexItem>
          <S.LineTextContainer>
            <S.Line3 src={line3}></S.Line3>
            <S.Title>ЭФФЕКТИВНОСТЬ</S.Title>
          </S.LineTextContainer>
          <S.PunktDescription>
            Снижение нагрузки на бухгалтера и отдел кадров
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
          <S.PunktDescription>организациям и лицензионных сборов</S.PunktDescription>
        </S.FlexItem>
        <S.FlexItemImage src={images.img3}></S.FlexItemImage>
      </S.FlexContainer>
    </S.SectionBig>

      <S.SectionChoise>
        <S.ContainerChoice>
          <S.ChoiseTitleF>
            РАСКРОЙ ГРАНИЦЫ С НАМИ:
            </S.ChoiseTitleF>
            <S.ChoiseTitle>
             ТАМОЖЕННЫЕ УСЛУГИ С ИННОВАЦИОННЫМ ПОДХОДОМ
          </S.ChoiseTitle>
          <S.ChoiseButton>КОНСУЛЬТАЦИЯ</S.ChoiseButton>
        </S.ContainerChoice>
      </S.SectionChoise>
    </>
  );
};
