import { StyledHome as S } from "./Home.styles";
import line from "../../assets/line.svg";
import { SlideBar } from "../../Components/SlideBar/SlideBar";
import line3 from "../../assets/section3/line3.svg";
import img1 from "../../assets/section3/img1.svg";
import img2 from "../../assets/section3/img2.svg";
import img3 from "../../assets/section3/img3.svg";
import { Header } from "../../Components/Header/Header";
import { useEffect, useRef, useState } from "react";
import profBack1 from "../../assets/home/profBack1.svg";
import profBack2 from "../../assets/home/profBack2.svg";
import profBack3 from "../../assets/home/profBack3.svg";
import menu from "../../assets/menu.svg";
import { useNavigate } from "react-router-dom";
import menuBurger from "../../assets/home/menuBurger.svg";
import video from "../../assets/video/ELMARDI.mp4";
import icon1 from "../../assets/home/icon1.svg";
import icon2 from "../../assets/home/icon2.svg";
import icon3 from "../../assets/home/icon3.svg";
import icon4 from "../../assets/home/icon4.svg";
import { BitrixForm } from "../../Components/BitrixComponent/Bitrix";
import SEO from "../../SEO";
import { keywords } from "../../Components/Keyworlds/Keyworlds";
import { description } from "../../Components/Keyworlds/Keyworlds";
import { HelmetProvider } from "react-helmet-async";
import photoNoVideo from "../../assets/video/photoNoVideo.png";

export const Home = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState({
    img1: img1,
    img2: img2,
    img3: img3,
  });
  const [isFormVisible, setFormVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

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
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleToCustomer = () => {
    navigate("/customer");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleToDocumentation = () => {
    navigate("/documentation");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleServiceClick = () => {
    navigate("/services");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleAboutClick = () => {
    navigate("/about");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleHWarehouseClick = () => {
    navigate("/warehouseservices");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleHTransportClick = () => {
    navigate("/transportservices");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        overlayRef.current &&
        !overlayRef.current.contains(event.target as Node)
      ) {
        setMenuVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleButtonClick = () => {
    setFormVisible(true);
  };

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const preloadImages = [line, photoNoVideo];
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => setIsLoading(false);
    });
  }, []);
  useEffect(() => {
    const video = document.querySelector("video");
    if (video) {
      video.oncanplaythrough = () => setIsLoading(false);
    }
  }, []);

  return (
    <>
    <HelmetProvider>
      <Header />
      <SEO 
        title="Таможенные услуги и пошлины – Всё о таможне" 
        description={description} 
        keywords={keywords} 
      />
      <S.Section>
      {isLoading ? (
            <S.SectionSceleton>
            <S.SkeletonContainer>
              <S.SkeletonTitle>ELMARDI</S.SkeletonTitle>
              <S.SkeletonSubtitle>Профессиональная помощь в таможенном оформлении, складских и
              транспортных услугах.</S.SkeletonSubtitle>
              <S.SkeletonDescription >Работаем оперативно, надежно и с учетом всех требований
              законодательства.</S.SkeletonDescription>
            </S.SkeletonContainer>
            </S.SectionSceleton>
          ) : (
            <>
              <S.HeaderMenu>
                <S.HeaderMenuButton
                  onClick={() => setMenuVisible(true)}
                  $isActive={menuVisible}
                >
                  <S.IconMenu src={menu}></S.IconMenu>
                </S.HeaderMenuButton>
                <S.Overlay $isVisible={menuVisible} ref={overlayRef}>
                  <S.HeaderDropdown $isVisible={menuVisible} ref={menuRef}>
                    <S.ContainerMenu>
                      <S.HeaderMenuButtonTwo
                        onClick={() => setMenuVisible(false)}
                        $isActive={menuVisible}
                      >
                        <S.MenuBurger src={menuBurger}></S.MenuBurger>
                      </S.HeaderMenuButtonTwo>
                      <S.MenuTitle>МЕНЮ</S.MenuTitle>
                    </S.ContainerMenu>
                    <S.HeaderDropdownItem onClick={handleServiceClick}>
                      Услуги
                    </S.HeaderDropdownItem>

                    <S.ContainerMenuIcon>
                      <S.FooterDescription onClick={handleToCustomer}>
                        <S.HeaderIcon src={icon1}></S.HeaderIcon>
                        Таможенный представитель
                      </S.FooterDescription>
                    </S.ContainerMenuIcon>

                    <S.ContainerMenuIcon>
                      <S.FooterDescription onClick={handleToDocumentation}>
                        <S.HeaderIconDoc src={icon2}></S.HeaderIconDoc>{" "}
                        {/* <S.HeaderIcon src={icon2}> </S.HeaderIcon> */}
                        Документации
                      </S.FooterDescription>
                    </S.ContainerMenuIcon>

                    <S.ContainerMenuIcon>
                      <S.FooterDescription onClick={handleHWarehouseClick}>
                        <S.HeaderIconServ src={icon3}></S.HeaderIconServ>{" "}
                        {/* <S.HeaderIcon src={icon3}> </S.HeaderIcon> */}
                        Складские услуги
                      </S.FooterDescription>
                    </S.ContainerMenuIcon>

                    <S.ContainerMenuIconPast>
                      <S.FooterDescription onClick={handleHTransportClick}>
                        <S.HeaderIconTrans src={icon4}></S.HeaderIconTrans>{" "}
                        {/* <S.HeaderIcon src={icon4}> </S.HeaderIcon> */}
                        Транспортные услуги
                      </S.FooterDescription>
                    </S.ContainerMenuIconPast>

                    <S.HeaderDropdownItem onClick={handleAboutClick}>
                      О компании
                    </S.HeaderDropdownItem>

                    <S.HeaderLine></S.HeaderLine>
                    <S.FooterDescriptionNum>
                      +375 44 535-00-52
                    </S.FooterDescriptionNum>
                    <S.FooterButtonMenu onClick={handleButtonClick}>
                      ЗАКАЗАТЬ ЗВОНОК
                    </S.FooterButtonMenu>
                    {isFormVisible && (
                      <BitrixForm
                        isVisible={isFormVisible}
                        onClose={() => setFormVisible(false)}
                      />
                    )}
                  </S.HeaderDropdown>
                </S.Overlay>
              </S.HeaderMenu>

              <S.HomeContainer>
                <S.Video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={photoNoVideo}                  
                  preload="auto"
                >
                  <source src={video} type="video/mp4" />
                  <source src={video} type="video/webm" />
                  <source src={video} type="video/ogg" />
                  Your browser does not support the video tag.
                </S.Video>

                <S.HomeBlock>
                  <S.HomeTitle>ELMARDI</S.HomeTitle>
                  <S.HomeSubtitle>
                    Профессиональная помощь в таможенном оформлении, складских и
                    транспортных услугах.
                  </S.HomeSubtitle>
                  <S.HomeDescription>
                    Работаем оперативно, надежно и с учетом всех требований
                    законодательства.
                  </S.HomeDescription>
                  <S.HomeButton onClick={handleButtonClick}>
                    КОНСУЛЬТАЦИЯ
                  </S.HomeButton>

                  <S.HomeLine src={line}></S.HomeLine>
                </S.HomeBlock>
              </S.HomeContainer>
            </>
          )}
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
            <S.FLexLineBox>
              <S.LineTextContainer>
                <S.Line3 src={line3}></S.Line3>
                <S.Title>ЭФФЕКТИВНОСТЬ</S.Title>
              </S.LineTextContainer>
            </S.FLexLineBox>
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
            <S.PunktDescription>
              Оптимизация процессов и эффективности{" "}
            </S.PunktDescription>
            <S.PunktDescription>
              Отсутсвие выплат сторонним организациям и лицензионных сборов
            </S.PunktDescription>
          </S.FlexItem>
          <S.FlexItemImage src={images.img3}></S.FlexItemImage>
        </S.FlexContainer>
      </S.SectionBig>

      <S.SectionChoise>
        <S.ContainerChoice>
          <S.ChoiseTitleF>РАСКРОЙ ГРАНИЦЫ С НАМИ:</S.ChoiseTitleF>
          <S.ChoiseTitle>
            ТАМОЖЕННЫЕ УСЛУГИ С ИННОВАЦИОННЫМ ПОДХОДОМ
          </S.ChoiseTitle>
          <S.ChoiseButton onClick={handleButtonClick}>
            КОНСУЛЬТАЦИЯ
          </S.ChoiseButton>
        </S.ContainerChoice>
      </S.SectionChoise>
      </HelmetProvider>
    </>
  );
};
