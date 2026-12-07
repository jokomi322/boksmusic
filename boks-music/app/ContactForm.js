"use client";
import { useState } from "react";

// 지금은 화면에만 접수 메시지를 보여 줍니다.
// 실제로 문의를 받으려면 Formspree, Google Forms, 이메일 API 등을 연결하세요.
export default function ContactForm({ courses }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form">
        <p className="sent">상담 신청 화면 예시입니다. 아직 실제로 전송되지는 않아요. 문의는 전화로 부탁드립니다.</p>
        <button className="btn" type="button" onClick={() => setSent(false)}>다시 작성하기</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>학생 이름<input name="name" type="text" required autoComplete="name" /></label>
      <label>연락처<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label>희망 과정
        <select name="course">
          {courses.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
      </label>
      <label>문의 내용<textarea name="message" rows={3} /></label>
      <button className="btn solid" type="submit">상담 신청하기</button>
    </form>
  );
}
