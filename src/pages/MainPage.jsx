import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled, { keyframes, css } from "styled-components";
import Header from "../components/Header";
import { courseService, authService } from "../services";

const MainPage = () => {
  const navigate = useNavigate();
  const [featuredCourse, setFeaturedCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const loadFeaturedCourse = async () => {
      if (!authService.isAuthenticated()) {
        navigate("/login");
        return;
      }
      try {
        setIsLoading(true);
        const result = await courseService.getAllCourses();
        if (result.success) {
          const compArchCourse = result.data.find(
            (c) => c.name === "Компьютер архитектурасы"
          );
          if (compArchCourse) {
            setFeaturedCourse({
              ...compArchCourse,
              lessons_count: compArchCourse.lessons?.length || 0,
            });
          } else if (result.data.length > 0) {
            setFeaturedCourse({
              ...result.data[0],
              lessons_count: result.data[0].lessons?.length || 0,
            });
          }
        } else {
          setError(result.message);
        }
      } catch (err) {
        setError("Курсты жүктеу кезінде қате пайда болды");
      } finally {
        setIsLoading(false);
        setTimeout(() => setVisible(true), 50);
      }
    };
    loadFeaturedCourse();
  }, [navigate]);

  return (
    <PageWrapper>
      <Header />

      {isLoading ? (
        <LoadingScreen>
          <Spinner />
          <LoadingLabel>Жүктелуде...</LoadingLabel>
        </LoadingScreen>
      ) : (
        <>
          {/* ─── Hero ─── */}
          <HeroSection>
            <GridPattern />
            <GlowBlob style={{ top: "10%", left: "5%" }} />
            <GlowBlob style={{ bottom: "15%", right: "10%", animationDelay: "2s" }} />

            <HeroInner visible={visible}>
              <Eyebrow>Компьютер архитектурасы</Eyebrow>

              <HeroTitle>
                Жүйені<br />
                <Highlight>Іштен</Highlight> түсін
              </HeroTitle>

              <HeroDesc>
                Процессор, жад, шина — компьютердің жұмыс принциптерін тереңдете
                зерттеп, аппараттық және бағдарламалық байланысты меңгер.
              </HeroDesc>

              <HeroActions>
                {featuredCourse ? (
                  <PrimaryBtn to={`course/${featuredCourse.id}`}>
                    <BtnIcon>▶</BtnIcon> Оқуды бастау
                  </PrimaryBtn>
                ) : (
                  <PrimaryBtn to="/">
                    <BtnIcon>▶</BtnIcon> Оқуды бастау
                  </PrimaryBtn>
                )}
              </HeroActions>

              {featuredCourse && (
                <CourseBadgeRow>
                  <CourseBadge>
                    <BadgeIcon>📚</BadgeIcon>
                    {featuredCourse.lessons_count} сабақ
                  </CourseBadge>
                  <CourseBadge>
                    <BadgeIcon>🎯</BadgeIcon>
                    Толық курс
                  </CourseBadge>
                  <CourseBadge>
                    <BadgeIcon>🏆</BadgeIcon>
                    Сертификат
                  </CourseBadge>
                </CourseBadgeRow>
              )}
            </HeroInner>

            <HeroVisual visible={visible}>
              <CircuitCard>
                <CircuitTop>
                  <ChipLabel>CPU</ChipLabel>
                  <ChipGrid>
                    {Array.from({ length: 16 }).map((_, i) => (
                      <ChipCell key={i} delay={`${(i * 0.15).toFixed(2)}s`} />
                    ))}
                  </ChipGrid>
                </CircuitTop>
                <CircuitBus>
                  <BusLabel>Деректер шинасы</BusLabel>
                  <BusLine />
                  <BusLine style={{ opacity: 0.5 }} />
                  <BusLine style={{ opacity: 0.25 }} />
                </CircuitBus>
                <CircuitBottom>
                  <MemBlock>RAM</MemBlock>
                  <MemBlock style={{ opacity: 0.7 }}>ROM</MemBlock>
                  <MemBlock style={{ opacity: 0.5 }}>CACHE</MemBlock>
                </CircuitBottom>
              </CircuitCard>
            </HeroVisual>
          </HeroSection>

          {/* ─── Features ─── */}
          <FeaturesSection>
            <SectionHeader>
              <SectionTag>Не үйренесің?</SectionTag>
              <SectionTitle>Компьютер архитектурасын неліктен оқу керек?</SectionTitle>
            </SectionHeader>

            <FeaturesGrid>
              {FEATURES.map((f, i) => (
                <FeatureCard key={i} delay={`${i * 0.1}s`}>
                  <FeatureIconWrap>{f.icon}</FeatureIconWrap>
                  <FeatureTitle>{f.title}</FeatureTitle>
                  <FeatureDesc>{f.desc}</FeatureDesc>
                </FeatureCard>
              ))}
            </FeaturesGrid>
          </FeaturesSection>

          {/* ─── CTA Banner ─── */}
          <CtaBanner>
            <CtaInner>
              <CtaText>
                <CtaTitle>Білімді бүгін бастау</CtaTitle>
                <CtaSub>
                  Тіркеліп, компьютер архитектурасы курсына тегін қол жеткіз.
                </CtaSub>
              </CtaText>
              {featuredCourse && (
                <CtaBtn to={`course/${featuredCourse.id}`}>
                  Оқуды бастау →
                </CtaBtn>
              )}
            </CtaInner>
          </CtaBanner>

          {/* ─── Footer ─── */}
          <Footer>
            <FooterInner>
              <FooterBrand>
                Comp<Accent>Arch</Accent>
              </FooterBrand>
              <FooterCopy>
                © {new Date().getFullYear()} CompArch. Барлық құқықтар қорғалған.
              </FooterCopy>
            </FooterInner>
          </Footer>
        </>
      )}
    </PageWrapper>
  );
};

const FEATURES = [
  {
    icon: "💻",
    title: "Аппараттық жабдықты түсіну",
    desc: "Бағдарламалардың аппараттық деңгейде қалай орындалатынын меңгер.",
  },
  {
    icon: "⚙️",
    title: "Өнімділікті оңтайландыру",
    desc: "Процессор архитектурасын білу — тиімді код жазудың кілті.",
  },
  {
    icon: "🔧",
    title: "Жүйелік дизайн",
    desc: "Заманауи есептеуіш жүйелердің негізгі блоктарын зерттей.",
  },
  {
    icon: "🚀",
    title: "Болашақ технологиялар",
    desc: "Бұлтты, шеткі және кванттық есептеулерге берік іргетас қал.",
  },
];

export default MainPage;

/* ─────────────────── Animations ─────────────────── */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50%       { transform: scale(1.15); opacity: 0.9; }
`;

const blink = keyframes`
  0%, 100% { opacity: 0.15; }
  50%       { opacity: 0.9; }
`;

const flow = keyframes`
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const dash = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(300%); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* ─────────────────── Layout ─────────────────── */

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0d1117;
  color: #e6edf3;
  font-family: 'Segoe UI', system-ui, sans-serif;
`;

/* ─────────────────── Loading ─────────────────── */

const LoadingScreen = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 60vh;
`;

const Spinner = styled.div`
  width: 42px; height: 42px;
  border: 3px solid rgba(88,166,255,.15);
  border-top-color: #58a6ff;
  border-radius: 50%;
  animation: ${spin} .8s linear infinite;
`;

const LoadingLabel = styled.p`
  color: #8b949e;
  font-size: .95rem;
`;

/* ─────────────────── Hero ─────────────────── */

const GridPattern = styled.div`
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(88,166,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(88,166,255,.06) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
`;

const GlowBlob = styled.div`
  position: absolute;
  width: 380px; height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(88,166,255,.18), transparent 70%);
  animation: ${pulse} 6s ease-in-out infinite;
  pointer-events: none;
`;

const HeroSection = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
  padding: 120px 80px 100px;
  overflow: hidden;
  min-height: 90vh;

  @media (max-width: 1024px) { padding: 80px 40px; flex-direction: column; min-height: auto; }
  @media (max-width: 600px)  { padding: 60px 20px; }
`;

const HeroInner = styled.div`
  flex: 1;
  max-width: 580px;
  opacity: 0;
  ${({ visible }) => visible && css`
    animation: ${fadeUp} .7s ease forwards;
  `}
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-size: .78rem;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #58a6ff;
  background: rgba(88,166,255,.1);
  border: 1px solid rgba(88,166,255,.25);
  border-radius: 100px;
  padding: 5px 14px;
  margin-bottom: 28px;
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.6rem, 5vw, 4.2rem);
  font-weight: 800;
  line-height: 1.08;
  color: #f0f6fc;
  margin: 0 0 24px;
  letter-spacing: -.02em;
`;

const Highlight = styled.span`
  background: linear-gradient(90deg, #58a6ff, #3fb950, #58a6ff);
  background-size: 200% 200%;
  animation: ${flow} 4s ease infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const HeroDesc = styled.p`
  font-size: 1.15rem;
  line-height: 1.7;
  color: #8b949e;
  margin: 0 0 40px;
  max-width: 480px;
`;

const HeroActions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 36px;
`;

const PrimaryBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: linear-gradient(135deg, #1f6feb, #388bfd);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(31,111,235,.4);
  transition: transform .2s, box-shadow .2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(31,111,235,.55);
  }
`;

const BtnIcon = styled.span`font-size: .8rem;`;

const CourseBadgeRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const CourseBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 100px;
  font-size: .82rem;
  color: #8b949e;
`;

const BadgeIcon = styled.span`font-size: .9rem;`;

/* ─────────────────── Visual Card ─────────────────── */

const HeroVisual = styled.div`
  flex: 0 0 auto;
  opacity: 0;
  ${({ visible }) => visible && css`
    animation: ${fadeUp} .9s .2s ease forwards;
  `}

  @media (max-width: 1024px) { width: 100%; max-width: 420px; margin: 0 auto; }
`;

const CircuitCard = styled.div`
  background: rgba(22,27,34,.9);
  border: 1px solid rgba(88,166,255,.2);
  border-radius: 20px;
  padding: 32px;
  width: 340px;
  box-shadow: 0 20px 60px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.06);

  @media (max-width: 420px) { width: 100%; }
`;

const CircuitTop = styled.div`
  margin-bottom: 20px;
`;

const ChipLabel = styled.div`
  font-size: .7rem;
  font-weight: 700;
  letter-spacing: .1em;
  color: #58a6ff;
  margin-bottom: 10px;
`;

const ChipGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
`;

const ChipCell = styled.div`
  height: 18px;
  border-radius: 3px;
  background: rgba(88,166,255,.15);
  animation: ${blink} 3s ${({ delay }) => delay} ease-in-out infinite;
`;

const CircuitBus = styled.div`
  margin-bottom: 20px;
`;

const BusLabel = styled.div`
  font-size: .7rem;
  color: #8b949e;
  margin-bottom: 8px;
`;

const BusLine = styled.div`
  position: relative;
  height: 3px;
  background: rgba(88,166,255,.12);
  border-radius: 2px;
  margin-bottom: 5px;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 40%;
    height: 100%;
    background: linear-gradient(90deg, transparent, #58a6ff, transparent);
    animation: ${dash} 2.5s ease-in-out infinite;
  }
`;

const CircuitBottom = styled.div`
  display: flex;
  gap: 8px;
`;

const MemBlock = styled.div`
  flex: 1;
  padding: 10px 6px;
  background: rgba(63,185,80,.08);
  border: 1px solid rgba(63,185,80,.2);
  border-radius: 8px;
  text-align: center;
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .08em;
  color: #3fb950;
`;

/* ─────────────────── Features ─────────────────── */

const FeaturesSection = styled.section`
  padding: 100px 80px;
  background: #0d1117;

  @media (max-width: 1024px) { padding: 80px 40px; }
  @media (max-width: 600px)  { padding: 60px 20px; }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const SectionTag = styled.div`
  display: inline-block;
  font-size: .78rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #3fb950;
  margin-bottom: 12px;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 700;
  color: #f0f6fc;
  margin: 0;
  letter-spacing: -.01em;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  max-width: 1100px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
  background: rgba(22,27,34,.8);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 16px;
  padding: 32px 28px;
  transition: transform .25s, border-color .25s, box-shadow .25s;
  animation: ${fadeUp} .5s ${({ delay }) => delay} ease both;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(88,166,255,.3);
    box-shadow: 0 12px 40px rgba(88,166,255,.12);
  }
`;

const FeatureIconWrap = styled.div`
  font-size: 2rem;
  margin-bottom: 18px;
`;

const FeatureTitle = styled.h3`
  font-size: 1.05rem;
  font-weight: 700;
  color: #f0f6fc;
  margin: 0 0 10px;
`;

const FeatureDesc = styled.p`
  font-size: .9rem;
  line-height: 1.65;
  color: #8b949e;
  margin: 0;
`;

/* ─────────────────── CTA ─────────────────── */

const CtaBanner = styled.div`
  margin: 0 80px 80px;
  border-radius: 20px;
  background: linear-gradient(135deg, #0c2340 0%, #0d2e4f 100%);
  border: 1px solid rgba(88,166,255,.2);
  overflow: hidden;

  @media (max-width: 1024px) { margin: 0 40px 60px; }
  @media (max-width: 600px)  { margin: 0 20px 40px; }
`;

const CtaInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 48px 56px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 40px 32px;
  }
`;

const CtaText = styled.div``;

const CtaTitle = styled.h3`
  font-size: 1.6rem;
  font-weight: 700;
  color: #f0f6fc;
  margin: 0 0 8px;
`;

const CtaSub = styled.p`
  font-size: .95rem;
  color: #8b949e;
  margin: 0;
`;

const CtaBtn = styled(Link)`
  flex-shrink: 0;
  display: inline-block;
  padding: 14px 32px;
  background: linear-gradient(135deg, #1f6feb, #388bfd);
  color: #fff;
  font-weight: 700;
  font-size: .95rem;
  border-radius: 10px;
  text-decoration: none;
  box-shadow: 0 4px 20px rgba(31,111,235,.4);
  transition: transform .2s, box-shadow .2s;
  white-space: nowrap;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(31,111,235,.55);
  }
`;

/* ─────────────────── Footer ─────────────────── */

const Footer = styled.footer`
  background: #010409;
  border-top: 1px solid rgba(255,255,255,.06);
  padding: 40px 80px;
  margin-top: auto;

  @media (max-width: 600px) { padding: 32px 20px; }
`;

const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
`;

const FooterBrand = styled.div`
  font-size: 1.25rem;
  font-weight: 800;
  color: #f0f6fc;
  letter-spacing: .02em;
`;

const Accent = styled.span`color: #58a6ff;`;

const FooterCopy = styled.p`
  font-size: .82rem;
  color: #484f58;
  margin: 0;
`;
