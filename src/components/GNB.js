/**
 * GNB
 * 전역 네비게이션 바 컴포넌트입니다.
 */

import { Link } from 'react-router-dom';
import './GNB.css';

export default function GNB() {
  return (
    <nav className="gnb">
      <div className="gnb-container">
        <Link to="/">
          <picture className="gnb-logo">
            <source media="(min-width: 640px)" srcSet="/logo/logo-large.svg" />
            <img src="/logo/logo-small.svg" alt="logo" />
          </picture>
        </Link>
      </div>
    </nav>
  );
}

