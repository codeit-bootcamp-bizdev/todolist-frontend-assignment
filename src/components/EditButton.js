/**
 * EditButton
 * 상세보기 페이지에서 사용하는 "수정 완료" 버튼 컴포넌트입니다.
 */

import './EditButton.css';

export default function EditButton({ ...props }) {
  return (
    <button
      type="button"
      className="edit-button"
      {...props}
    >
      <img src="/ic/check.svg" alt="check" />
      <span>수정 완료</span>
    </button>
  );
}

