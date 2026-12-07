import ContactForm from "./ContactForm";

// ── 여기 내용만 고치면 사이트 문구가 바뀝니다 ──
const courses = [
  { age: "5~7세", name: "유아 놀이 피아노", desc: "리듬 놀이와 계이름 카드로 음악과 먼저 친해지는 과정", books: "교재: [교재명]" },
  { age: "초등", name: "기초 · 체르니", desc: "바이엘부터 체르니 100·30까지 단계별 진도와 이론", books: "교재: 바이엘, 체르니, 소나티네" },
  { age: "중·고등", name: "예중 · 예고 · 입시", desc: "입시곡 선정, 실기 대비, 모의 실기 평가", books: "상담 후 개별 커리큘럼" },
  { age: "성인", name: "성인 취미 피아노", desc: "배우고 싶은 곡으로 시작하는 저녁·주말 레슨", books: "가요 · OST · 클래식 선택" },
];

const teachers = [
  { name: "원장 [이름]", info: "[학교] 피아노과 졸업 · 경력 [N]년" },
  { name: "[강사 이름]", info: "[학교] 피아노과 · 담당: 유아·초등" },
  { name: "[강사 이름]", info: "[학교] 피아노과 · 담당: 입시·성인" },
];

const fees = [
  { name: "유아 · 주 2회", price: "월 [금액]원" },
  { name: "초등 · 주 5회", price: "월 [금액]원" },
  { name: "중고등 입시", price: "월 [금액]원" },
  { name: "성인 취미 · 주 1회", price: "월 [금액]원" },
];

const hours = [
  { day: "평일", time: "[시작] ~ [마감]" },
  { day: "토요일", time: "[시작] ~ [마감]" },
  { day: "일요일 · 공휴일", time: "휴무" },
];

const faq = [
  { q: "피아노를 처음 배우는데 몇 살부터 시작하면 좋을까요?", a: "[답변: 보통 시작 나이, 유아반 운영 방식]" },
  { q: "집에 피아노가 없어도 되나요?", a: "[답변: 학원 연습실 이용 방법, 디지털 피아노 추천 여부]" },
  { q: "레슨 시간과 횟수는 어떻게 되나요?", a: "[답변: 1회 수업 시간, 주당 횟수]" },
  { q: "결석하면 보강이 되나요?", a: "[답변: 보강 규정]" },
  { q: "수업료 환불 규정은 어떻게 되나요?", a: "[답변: 환불 규정]" },
];

// 3옥타브 건반의 검은건반 위치
const blackKeys = [];
for (let i = 0; i < 20; i++) {
  if ([0, 1, 3, 4, 5].includes(i % 7)) blackKeys.push(((i + 1) / 21) * 100 - 1.45);
}

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a href="#top" className="logo">Bok&apos;s Music</a>
          <nav className="nav" aria-label="메인 메뉴">
            <a href="#about">학원 소개</a>
            <a href="#courses">수업 과정</a>
            <a href="#teachers">강사진</a>
            <a href="#fees">수업료·시간표</a>
            <a href="#faq">자주 묻는 질문</a>
            <a href="#visit">오시는 길</a>
          </nav>
          <a href="#contact" className="btn red">무료 상담 신청</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap split">
            <div>
              <p className="eyebrow">[동네 이름] · 유아부터 성인까지 1:1 개인 레슨</p>
              <h1>처음 건반을 누르는 날부터<br />첫 연주회 무대까지</h1>
            </div>
            <div>
              <p className="intro">아이 한 명 한 명의 속도에 맞춘 개인 레슨으로 바른 손 모양과 악보 읽기부터 차근차근 가르칩니다. 매년 정기 연주회에서 배운 곡을 무대에 올립니다.</p>
              <div className="actions">
                <a href="#contact" className="btn solid">체험 레슨 예약하기</a>
                <a href="#courses" className="btn">수업 과정 보기</a>
              </div>
            </div>
          </div>
          <div className="piano" aria-hidden="true">
            <div className="keys">
              {blackKeys.map((left) => <div key={left} className="black" style={{ left: `${left}%` }} />)}
            </div>
          </div>
        </section>

        <section id="about" className="band dark">
          <div className="wrap about">
            <div>
              <h2>원장 인사</h2>
              <p>[원장님 인사말 2~3문장: 학원을 연 이유, 가르치는 철학, 학생에게 바라는 것.]</p>
              <p><strong style={{ color: "#fbfaf7" }}>원장 [이름]</strong></p>
            </div>
            <div className="feat">
              <div><h3>1:1 개인 레슨</h3><p>진도와 교재를 학생마다 따로 정합니다.</p></div>
              <div><h3>개인 연습실</h3><p>방음 연습실 [개수]실, 업라이트·그랜드 피아노</p></div>
              <div><h3>이론·청음</h3><p>레슨 후 이론과 청음을 함께 익힙니다.</p></div>
              <div><h3>정기 연주회</h3><p>연 [횟수]회, 학부모 초청 발표회</p></div>
            </div>
          </div>
        </section>

        <section id="courses" className="band">
          <div className="wrap">
            <h2>수업 과정</h2>
            <p className="lead">나이와 목표에 맞는 과정을 골라 보세요. 첫 상담 때 수준을 확인하고 반을 정합니다.</p>
            <div className="grid">
              {courses.map((c) => (
                <article key={c.name} className="card">
                  <p className="age">{c.age}</p>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                  <p className="books">{c.books}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="teachers" className="band sand">
          <div className="wrap">
            <h2>강사진</h2>
            <div className="grid" style={{ "--min": "240px", marginTop: 28 }}>
              {teachers.map((t, i) => (
                <article key={i} className="teacher">
                  <div className="photo">강사 사진</div>
                  <div className="info"><h3>{t.name}</h3><p>{t.info}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fees" className="band">
          <div className="wrap grid" style={{ "--min": "420px", gap: 40 }}>
            <div>
              <h2>수업료</h2>
              <div className="rows">
                {fees.map((f) => <div key={f.name} className="row"><span>{f.name}</span><b>{f.price}</b></div>)}
              </div>
              <p className="note">교재비 별도 · 형제 할인 [조건]</p>
            </div>
            <div>
              <h2>운영 시간</h2>
              <div className="rows">
                {hours.map((h) => <div key={h.day} className="row"><span>{h.day}</span><b>{h.time}</b></div>)}
              </div>
              <p className="note">레슨 시간은 상담 후 개별로 정합니다.</p>
            </div>
          </div>
        </section>

        <section className="band dark">
          <div className="wrap">
            <h2>연주회 · 학원 소식</h2>
            <div className="grid" style={{ marginTop: 28 }}>
              <div className="tile">연주회 사진</div>
              <div className="tile">연습실 사진</div>
              <div className="notice">
                <p className="tag">공지</p>
                <p>[날짜] 정기 연주회 안내</p>
                <p>[날짜] 신규 원생 모집</p>
                <p>[날짜] 휴원 안내</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="band">
          <div className="wrap" style={{ maxWidth: 820 }}>
            <h2>자주 묻는 질문</h2>
            <div className="rows">
              {faq.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="band contact">
          <div className="wrap grid" style={{ "--min": "380px", gap: 40 }}>
            <div>
              <h2>무료 상담 · 체험 레슨</h2>
              <p style={{ marginTop: 16, lineHeight: 1.7 }}>남겨 주시면 하루 안에 연락드립니다. 바로 통화를 원하시면 [전화번호]로 연락 주세요.</p>
            </div>
            <ContactForm courses={courses} />
          </div>
        </section>

        <section id="visit" className="band">
          <div className="wrap grid" style={{ "--min": "380px", gap: 40, alignItems: "start" }}>
            <div className="map">지도 (구글·네이버·카카오 지도 삽입)</div>
            <div>
              <h2>오시는 길</h2>
              <p style={{ marginTop: 18, lineHeight: 1.8 }}>
                [주소]<br />
                [가까운 역·버스 정류장, 도보 몇 분]<br />
                주차: [가능 여부]<br />
                전화: [전화번호] · 카카오톡 채널: [채널명]
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <strong>Bok&apos;s Music</strong>
          <p>대표 [이름] · 사업자등록번호 [번호] · [주소]</p>
          <p>© {new Date().getFullYear()} Bok&apos;s Music</p>
        </div>
      </footer>
    </>
  );
}
