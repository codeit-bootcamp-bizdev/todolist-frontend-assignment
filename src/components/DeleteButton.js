/**
 * DeleteButton
 * 상세보기 페이지에서 사용하는 "삭제하기" 버튼 컴포넌트입니다.
 */

import './DeleteButton.css';

export default function DeleteButton({ ...props }) {
  return (
    <button
      type="button"
      className="delete-button"
      {...props}
    >
      <img src="/ic/X.svg" alt="check" />
      <span>삭제하기</span>
    </button>
  );
}

