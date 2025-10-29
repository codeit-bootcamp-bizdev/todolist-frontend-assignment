/**
 * CheckListDetail
 * 상세 보기 페이지에서 제목과 완료 여부를 표시하는 컴포넌트입니다.
 *
 * 특이사항
 * - 부모로부터 setter 함수를 받아와서 상태를 변경합니다.
 * - 제목이 변경될 때마다 input 요소의 너비를 자동으로 조정하기 위해 span 요소의 너비를 참조합니다.
 */

import { useEffect, useRef } from 'react';
import './CheckListDetail.css';

export default function CheckListDetail({ name, setName, isCompleted, setIsCompleted }) {
  const spanRef = useRef(null);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    setName(e.target.value);
  };

  useEffect(() => {
    if (spanRef.current && inputRef.current && name.length > 0) {
      inputRef.current.style.width = `${
        spanRef.current.getBoundingClientRect().width
      }px`;
    }
  }, [name.length]);

  return (
    <div className={`checklist-detail ${isCompleted ? 'detail-completed' : ''}`}>
      <div
        onClick={() => setIsCompleted(!isCompleted)}
        className={`detail-checkbox ${isCompleted ? 'detail-checkbox-completed' : ''}`}
      >
        {isCompleted && <img src="/ic/check_white.svg" alt="checked" />}
      </div>

      <span ref={spanRef} className="detail-hidden-span">
        {name}
      </span>

      <input
        type="text"
        ref={inputRef}
        className="detail-input"
        value={name}
        onChange={handleChange}
      />
    </div>
  );
}

