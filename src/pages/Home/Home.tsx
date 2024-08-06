import { StyledHome as S } from "./Home.styles";
import { Header } from "../../Components/Header/Header";
import line from "../../assets/line.svg";
import { SlideBar } from "../../Components/SlideBar/SlideBar";
export const Home = () => {
  return (
    <>
      <S.Section>
        <S.HomeContainer>
          <Header />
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
    </>
  );
};
