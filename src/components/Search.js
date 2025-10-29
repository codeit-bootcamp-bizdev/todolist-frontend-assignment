/**
 * Search
 * 메인 페이지에서 할 일을 추가할 때 사용하는 Input 컴포넌트입니다.
 * Figma에 표시된 이름(Search)을 그대로 사용했습니다.
 */

import './Search.css';

export default function Search({ ...props }) {
  return (
    <input
      type="text"
      placeholder="할 일을 입력해주세요"
      className="search-input"
      {...props}
    />
  );
}

