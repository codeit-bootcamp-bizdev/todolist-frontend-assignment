/**
 * CheckList
 * 메인 페이지에서 Todo 아이템을 보여주는 컴포넌트입니다.
 */

import { Link } from 'react-router-dom';
import './CheckList.css';

export default function CheckList({ id, name, isCompleted, checkTodo }) {
  return (
    <Link
      to={`/items/${id}`}
      className={`checklist ${isCompleted ? 'checklist-completed' : ''}`}
    >
      <div
        className={`checklist-checkbox ${isCompleted ? 'checkbox-completed' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          checkTodo(id, isCompleted);
        }}
      >
        {isCompleted && <img src="/ic/check_white.svg" alt="checked" />}
      </div>
      <div className={`checklist-name ${isCompleted ? 'name-completed' : ''}`}>{name}</div>
    </Link>
  );
}

