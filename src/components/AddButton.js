/**
 * AddButton
 * 메인 페이지에서 사용하는 "추가하기" 버튼 컴포넌트입니다.
 */

import './AddButton.css';

export default function AddButton({ ...props }) {
  return (
    <button
      type="button"
      className="add-button"
      {...props}
    >
      <img
        src="/ic/plus_black.svg"
        className={props.disabled ? "" : "invert-icon"}
        alt="plus"
      />
      <div className="add-button-text">추가하기</div>
    </button>
  );
}

