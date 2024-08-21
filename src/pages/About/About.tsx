import { StyledAbout as S } from "./About.styles";
import logo from "../../assets/about/logo.svg";
import icon1 from "../../assets/about/basil_document-outline.svg";
import icon2 from "../../assets/about/solar_passport-linear.svg";
import icon3 from "../../assets/about/people.svg";
import icon4 from "../../assets/about/heroicons-outline_office-building.svg";
import life from "../../assets/about/foto_life.svg";
import infDock from "../../assets/about/inf-dock.svg";
import infInst from "../../assets/about/inf-inst.svg";
import infLogistic from "../../assets/about/inf-logistic.svg";
import infMail from "../../assets/about/inf-mail.svg";
import QR from "../../assets/about/QRINST.svg";
import local from "../../assets/about/local.svg";
import litleLogo from "../../assets/CustomerSection/logoLitle.svg";

export const About = () => {
  return (
    <>
      <S.AboutSectionLittle>
        <S.AboutContainerLittleSection>
          <S.AboutLogo src={logo}></S.AboutLogo>
          <S.AboutLittleLogo src={litleLogo} ></S.AboutLittleLogo>
          <S.AboutDescription>
            Мы начинали свой путь с 2003 года с оптовой торговли и международных
            грузоперевозок. За почти двадцать лет работы маленькое частное
            предприятие выросло в преуспевающую динамично развивающуюся
            многопрофильную компанию, которая не останавливается на достигнутом
            и постоянно совершенствуется.
          </S.AboutDescription>
        </S.AboutContainerLittleSection>

        <S.SlideBarWrapper>
          <S.SlideLine></S.SlideLine>
          <S.SlideBarTitle>СЕГОДНЯ У НАС</S.SlideBarTitle>
          <S.SlideLine></S.SlideLine>
        </S.SlideBarWrapper>
      </S.AboutSectionLittle>

      <S.AboutFonContainer>
        <S.AboutFonItem>
          <S.AboutFonIcon src={icon2} />
          <S.AboutFonDescription>
            Отдел оформления утилизационного сбора
          </S.AboutFonDescription>
        </S.AboutFonItem>

        <S.AboutFonItem>
          <S.AboutFonIcon src={icon1} />
          <S.AboutFonDescription>
            Отдел по таможенному оформлению для Республики Беларусь и стран ЕАЭС
          </S.AboutFonDescription>
        </S.AboutFonItem>

        <S.AboutFonItem>
          <S.AboutFonIcon src={icon3} />
          <S.AboutFonDescription>
            Транспортно-логистический и экспедиционный отдел
          </S.AboutFonDescription>
        </S.AboutFonItem>

        <S.AboutFonItem>
          <S.AboutFonIcon src={icon4} />
          <S.AboutFonDescription>
            Отдел складской логистики и предварительного таможенного досмотра
          </S.AboutFonDescription>
        </S.AboutFonItem>
      </S.AboutFonContainer>

      <S.AboutSection>
        <S.AboutContainerLittleSection>
          <S.AboutLogoAbout src={life}></S.AboutLogoAbout>
          <S.AboutDescription>
            У нас трудятся высококвалифицированные специалисты, которые готовы
            прийти на помощь нашим клиентам в любой момент, независимо от
            времени суток. Мы работаем с товарами любой сложности и
            номенклатуры. За долгие годы работы еще не было случая, чтобы клиент
            пожалел, что обратился к нам за помощью.
          </S.AboutDescription>
        </S.AboutContainerLittleSection>
      </S.AboutSection>

      <S.AboutBlockSection>
        <S.AboutBlock>
          <S.AboutBlockTitle>КОНТАКТНАЯ ИНФОРМАЦИЯ</S.AboutBlockTitle>
          <S.AboutBlockContainer>
            <S.AboutBlockWrapper>
              <S.AboutBlockSubTitleBig>
                Мобильные номера:
              </S.AboutBlockSubTitleBig>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={infLogistic}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockSubTitle>Отдел логистики:</S.AboutBlockSubTitle>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={infDock}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockSubTitle>
                    Отдел оформления утилизационного сбора:
                  </S.AboutBlockSubTitle>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={infDock}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockSubTitle>
                    Отдел таможенного оформления:
                  </S.AboutBlockSubTitle>
                  <S.TelefonNumber> +375(44)535-00-52</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
            </S.AboutBlockWrapper>

            <S.AboutBlockWrapper>
              <S.AboutBlockSubTitleBig>
                Социальные сети:
              </S.AboutBlockSubTitleBig>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={infMail}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockSubTitle>
                    Электронная почта:
                  </S.AboutBlockSubTitle>
                  <S.TelefonNumber>taim-plus@tut.by</S.TelefonNumber>
                </S.WrapperText>
              </S.WrapperIcon>
              <S.WrapperIcon>
                <S.AboutBlockIcon src={infInst}></S.AboutBlockIcon>
                <S.WrapperText>
                  <S.AboutBlockSubTitle>Инстаграм:</S.AboutBlockSubTitle>
                  <S.TelefonNumberLast>@elmardi.by</S.TelefonNumberLast>
                </S.WrapperText>
              </S.WrapperIcon>
              <S.AboutBlockIconQR src={QR}></S.AboutBlockIconQR>
              <S.AboutBlockVisible>
                <S.AboutBlockSubTitleBig>Адрес офиса:</S.AboutBlockSubTitleBig>
                <S.WrapperTextFlex>
                  <S.AboutBlockIcon src={local} />
                  <S.TelefonNumber>
                    г. Минск ул. Тимирязева 114, 3-й этаж, офис 3087
                  </S.TelefonNumber>
                </S.WrapperTextFlex>
              </S.AboutBlockVisible>
            </S.AboutBlockWrapper>
          </S.AboutBlockContainer>
        </S.AboutBlock>
      </S.AboutBlockSection>
    </>
  );
};
