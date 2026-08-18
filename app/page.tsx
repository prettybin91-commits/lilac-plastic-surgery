"use client";

import { FormEvent, useRef, useState } from "react";
import Image from "next/image";

const Arrow = ({ direction = "right" }: { direction?: "right" | "down" }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={direction === "down" ? "icon down" : "icon"}><path d="M5 12h14M14 7l5 5-5 5" /></svg>
);

const CareIcon = ({ type }: { type: "diagnosis" | "guide" | "recovery" | "trust" }) => {
  const paths = {
    diagnosis: <><circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M9.5 12l1.7 1.7 3.6-4"/></>,
    guide: <><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.7-3.4 2.5-5 5.5-5 1.5 0 2.7.4 3.6 1.2M16 7h5M18.5 4.5v5M15 17l2 2 4-5"/></>,
    recovery: <><path d="M4 13h4l2-5 3.5 9 2.5-5h4"/><path d="M20.8 5.8A5 5 0 0 0 12 6a5 5 0 0 0-8.8-.2C.8 10 5 15.5 12 20c7-4.5 11.2-10 8.8-14.2Z"/></>,
    trust: <><path d="M12 3 5 6v5c0 4.7 2.8 8.2 7 10 4.2-1.8 7-5.3 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-5"/></>,
  };
  return <svg className="care-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
};

const treatments = [
  { no: "01", ko: "눈", en: "EYE", title: "표정은 그대로, 인상은 또렷하게", body: "눈매와 얼굴 비율, 움직임까지 함께 살펴 과하지 않은 선을 찾습니다.", tone: "eye" },
  { no: "02", ko: "코", en: "NOSE", title: "정면과 옆모습이 자연스럽게 이어지도록", body: "코만 높이는 대신 이마·입술·턱으로 이어지는 균형을 함께 설계합니다.", tone: "nose" },
  { no: "03", ko: "리프팅", en: "LIFTING", title: "시간을 지우기보다 좋은 인상을 남기도록", body: "피부 두께와 처짐의 방향을 진단해 꼭 필요한 단계만 제안합니다.", tone: "lift" },
];

const doctors = [
  { name: "윤서하", role: "대표원장 · 눈 성형", copy: "표정의 결을 지키는 섬세한 눈매 디자인", image: "/images/doctor-yoon-seoha.png", lead: true },
  { name: "차이준", role: "대표원장 · 코·윤곽", copy: "한 부위가 아닌 얼굴 전체의 연결을 설계", image: "/images/doctor-cha-ijun.png", lead: true },
  { name: "한유리", role: "원장 · 리프팅", copy: "피부층별 맞춤 리프팅", image: "/images/doctor-han-yuri.png", lead: false },
  { name: "서도현", role: "원장 · 마취통증의학과", copy: "회복까지 고려한 안전 관리", image: "/images/doctor-seo-dohyun.png", lead: false },
];

const shorts = [
  { label: "무보형물 직반코", image: "/images/shorts/s01.png" },
  { label: "자가늑 코재수술", image: "/images/shorts/s02.png" },
  { label: "자가코 콤플렉스 해결", image: "/images/shorts/s03.png" },
  { label: "원턱 교정", image: "/images/shorts/s04.png" },
  { label: "내 코 같은 코재수술", image: "/images/shorts/s05.png" },
  { label: "처진눈 교정", image: "/images/shorts/s06.png" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [consultOpen, setConsultOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [language, setLanguage] = useState<"KO" | "EN">("KO");
  const shortsRail = useRef<HTMLDivElement>(null);
  const heroVideo = useRef<HTMLVideoElement>(null);

  const moveShorts = (direction: -1 | 1) => {
    shortsRail.current?.scrollBy({ left: direction * Math.min(360, window.innerWidth * 0.78), behavior: "smooth" });
  };

  function submitConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get("name") || !form.get("phone")) { setError("이름과 연락처를 입력해 주세요."); return; }
    const agreed = form.get("privacy");
    if (!agreed) { setError("상담 신청을 위해 개인정보 수집에 동의해 주세요."); return; }
    setError("");
    setSubmitted(true);
    event.currentTarget.reset();
  }

  const closeMenu = () => setMenuOpen(false);
  const openConsult = () => { closeMenu(); setConsultOpen(true); };
  const toggleVideo = () => {
    const video = heroVideo.current;
    if (!video) return;
    if (video.paused) { void video.play(); setVideoPlaying(true); }
    else { video.pause(); setVideoPlaying(false); }
  };

  return (
    <>
      <a className="skip-link" href="#main">본문으로 바로가기</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="라일락성형외과 홈" onClick={closeMenu}>LILAC<span>PLASTIC SURGERY</span></a>
        <nav className="desktop-nav" aria-label="주 메뉴">
          <a href="#treatments">눈성형</a><a href="#treatments">코성형</a><a href="#treatments">리프팅·탄력</a><a href="#treatments">보톡스·필러</a><a href="#reviews">후기</a>
        </nav>
        <div className="language-switch" role="group" aria-label="언어 선택">
          <button type="button" className={language === "KO" ? "active" : ""} aria-pressed={language === "KO"} onClick={() => setLanguage("KO")}>Ko</button>
          <span aria-hidden="true">/</span>
          <button type="button" className={language === "EN" ? "active" : ""} aria-pressed={language === "EN"} onClick={() => setLanguage("EN")}>En</button>
        </div>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-label="모바일 메뉴">
          <p>MENU</p>
          <a href="#treatments" onClick={closeMenu}>눈성형 <Arrow /></a>
          <a href="#treatments" onClick={closeMenu}>코성형 <Arrow /></a>
          <a href="#treatments" onClick={closeMenu}>리프팅·탄력 <Arrow /></a>
          <a href="#treatments" onClick={closeMenu}>보톡스·필러 <Arrow /></a>
          <a href="#reviews" onClick={closeMenu}>후기 <Arrow /></a>
          <a className="mobile-consult" href="#consult" onClick={openConsult}>상담예약</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-video" aria-hidden="true">
            <video ref={heroVideo} autoPlay muted loop playsInline preload="metadata" poster="/images/consultation-hero.png">
              <source src="/videos/lilac-hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">눈 · 코 · 리프팅 집중 진료</p>
            <h1 id="hero-title">나답게,<br /><em>더 또렷하게.</em></h1>
            <p className="hero-desc">유행을 따라 얼굴을 바꾸는 대신,<br />당신다운 아름다움을 정교하게 발견합니다.</p>
            <div className="hero-actions"><a className="button primary" href="#consult" onClick={openConsult}>나의 고민 상담하기 <Arrow /></a><a className="text-link" href="#treatments">진료 분야 보기 <Arrow direction="down" /></a></div>
          </div>
          <button className="video-control" type="button" onClick={toggleVideo} aria-label={videoPlaying ? "배경 영상 일시정지" : "배경 영상 재생"}>{videoPlaying ? "Ⅱ" : "▶"}</button>
          <div className="location-ribbon" aria-label="A balance that feels like you, Apgujeong">
            <div className="ribbon-track" aria-hidden="true"><span>A BALANCE THAT FEELS LIKE YOU · APGUJEONG · </span><span>A BALANCE THAT FEELS LIKE YOU · APGUJEONG · </span></div>
          </div>
        </section>

        <section className="philosophy section" id="philosophy">
          <div className="manifesto"><p>예뻐지는 기준은<br />하나일 필요가 없으니까.</p><h2>YOU, <i>in focus.</i></h2></div>
          <div className="principles"><p>라일락은 얼굴의 단점을 먼저 찾지 않습니다. 표정, 분위기, 삶의 속도까지 이해한 뒤 오래 보아도 자연스러운 변화를 제안합니다.</p><ul><li>정밀한 진단</li><li>솔직한 제안</li><li>회복까지의 동행</li></ul></div>
        </section>

        <section className="treatments shorts-section section" id="treatments" aria-labelledby="treatment-title">
          <div className="shorts-brandbar">
            <h2 id="treatment-title"><svg className="shorts-logo" viewBox="0 0 28 34" aria-hidden="true"><path d="M18.7 1.7 7.2 8.4a6 6 0 0 0-2.2 8.2l1.2 2-3 1.8a4.8 4.8 0 0 0-1.7 6.5l2.2 3.7a4.8 4.8 0 0 0 6.6 1.7l10.9-6.4a6 6 0 0 0 2.2-8.2l-1.2-2 3-1.8a4.8 4.8 0 0 0 1.7-6.5l-2.2-3.8a4.4 4.4 0 0 0-6-1.9Z"/><path className="logo-play" d="m11 11 8 5-8 5Z"/></svg><span>YouTube Shorts</span></h2>
            <div><button type="button" onClick={() => moveShorts(-1)} aria-label="이전 쇼츠"><Arrow /></button><button type="button" onClick={() => moveShorts(1)} aria-label="다음 쇼츠"><Arrow /></button></div>
          </div>
          <div className="shorts-rail" ref={shortsRail} tabIndex={0} aria-label="유튜브 쇼츠 슬라이드">
            {shorts.map((short) => <article className="short-card source-card" key={short.label} aria-label={short.label}>
              <Image src={short.image} alt={short.label} fill sizes="(max-width: 767px) 58vw, 238px" />
            </article>)}
          </div>
        </section>

        <section className="doctors section" id="doctors" aria-labelledby="doctor-title">
          <div className="doctor-intro"><p className="eyebrow">COLLABORATIVE CARE</p><h2 id="doctor-title">진단의 밀도를 높이는 협진</h2><p>두 대표원장이 진단과 수술 계획을 함께 검토합니다. 필요한 변화와 하지 않아도 될 변화를 구분해 더 정교한 방향을 제안합니다.</p></div>
          <figure className="team-photo"><Image src="/images/doctors-group.png" alt="라일락성형외과 의료진 단체 사진" fill sizes="(max-width: 767px) 100vw, 86vw" /><figcaption>서로 다른 전문성, 하나의 진료 기준</figcaption></figure>
          <div className="doctor-grid">
            {doctors.map((doctor) => <article className={`doctor-card ${doctor.lead ? "lead" : ""}`} key={doctor.name}>
              <figure className="doctor-portrait"><Image src={doctor.image} alt={`${doctor.name} ${doctor.role} 프로필`} fill sizes="(max-width: 767px) 42vw, (max-width: 1023px) 45vw, 22vw" /></figure>
              <div><p>{doctor.lead ? "CHIEF DIRECTOR" : "SPECIALIST"}</p><h3>{doctor.name} <span>원장</span></h3><strong>{doctor.role}</strong><small>{doctor.copy}</small></div>
            </article>)}
          </div>
        </section>

        <section className="space-story" aria-label="라일락성형외과 진료 공간">
          <div className="space-photo"><Image src="/images/clinic-space.png" alt="자연광과 연한 핑크 좌석이 조화를 이루는 라일락성형외과 진료 공간" fill sizes="100vw" /></div>
        </section>

        <section className="promise section" id="reviews" aria-labelledby="promise-title">
          <div className="section-heading"><div><p className="eyebrow">라일락의 진료 원칙</p><h2 id="promise-title">결과만큼 중요한 진료의 모든 과정</h2></div></div>
          <div className="promise-grid">
            <article><CareIcon type="diagnosis"/><h3>두 원장의 교차 진단</h3><p>얼굴 비율과 기능을 여러 관점에서 확인해 계획의 밀도를 높입니다.</p></article>
            <article><CareIcon type="guide"/><h3>전담 상담 실명제</h3><p>처음 상담한 코디네이터가 회복 과정까지 이어서 안내합니다.</p></article>
            <article><CareIcon type="recovery"/><h3>회복 단계별 케어</h3><p>수술 후 1일·7일·30일, 필요한 시점에 상태를 확인합니다.</p></article>
            <article><CareIcon type="trust"/><h3>정직한 의료 정보</h3><p>가능한 결과뿐 아니라 한계와 주의사항까지 분명하게 설명합니다.</p></article>
          </div>
        </section>

        <section className="location section" id="location" aria-labelledby="location-title">
          <div className="map-art">
            <iframe src="https://maps.google.com/maps?q=%EC%95%95%EA%B5%AC%EC%A0%95%EB%A1%9C%EB%8D%B0%EC%98%A4%EC%97%AD&z=16&output=embed" title="압구정로데오역 주변 지도" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="location-copy"><p className="eyebrow">오시는 길</p><h2 id="location-title">압구정로데오역에서 도보 4분</h2><address>서울 강남구 언주로 168길 00<br />라일락 빌딩 3–5F</address><dl><div><dt>지하철</dt><dd>압구정로데오역 5번 출구 도보 4분</dd></div><div><dt>진료시간</dt><dd>평일 10:00–19:00 · 토요일 10:00–16:00</dd></div><div><dt>주차</dt><dd>건물 내 발렛파킹 가능</dd></div></dl><div className="map-links"><a href="tel:025550100">전화문의</a></div></div>
        </section>

      </main>

      <footer><a className="wordmark footer-mark" href="#top">LILAC<span>PLASTIC SURGERY</span></a><p>나답게, 더 또렷하게.</p><div><a href="#treatments">진료분야</a><a href="#doctors">의료진</a><a href="#location">오시는 길</a></div><small>© 2026 LILAC PLASTIC SURGERY. ALL RIGHTS RESERVED.</small></footer>
      <aside className={`quick-consult ${consultOpen ? "is-open" : ""} ${menuOpen ? "menu-is-open" : ""}`} id="consult" aria-label="빠른 상담예약">
        <button className="consult-toggle" type="button" aria-expanded={consultOpen} aria-controls="quick-consult-form" onClick={() => setConsultOpen(!consultOpen)}><span><b>빠른 상담예약</b><small>이름과 연락처만 남겨주세요</small></span><span aria-hidden="true">{consultOpen ? "닫기" : "열기"} ↑</span></button>
        <form id="quick-consult-form" onSubmit={submitConsultation} noValidate>
          <strong>빠른 상담예약</strong>
          <label><span>이름</span><input name="name" autoComplete="name" required placeholder="성함" /></label>
          <label><span>연락처</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="010-0000-0000" /></label>
          <label><span>관심 분야</span><select name="treatment" defaultValue=""><option value="" disabled>관심 분야</option><option>눈성형</option><option>코성형</option><option>리프팅·탄력</option><option>보톡스·필러</option></select></label>
          <label className="quick-check"><input name="privacy" type="checkbox" value="agree" /><span>개인정보 수집 동의</span></label>
          <button type="submit">상담 신청 <Arrow /></button>
          {error && <p className="quick-message error" role="alert">{error}</p>}
          {submitted && <p className="quick-message success" role="status">상담 신청이 접수되었습니다.</p>}
        </form>
      </aside>
    </>
  );
}
