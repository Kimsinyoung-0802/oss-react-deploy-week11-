// src/App.js

import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        
        {/* 수정 1: h1 태그 추가 */}
        <h1>OSS React 과제 완료!</h1>
        
        {/* 수정 2: p 태그 내용 변경 */}
        <p>
          React 프로젝트 3가지 수정을 완료했습니다. Vercel 배포를 준비합니다.
        </p>
        
        {/* 수정 3: a 태그 내용 변경 */}
        <a
          className="App-link"
          href="https://github.com/Kimsinyoung-0802" 
          target="_blank"
          rel="noopener noreferrer"
        >
          내 깃허브 방문하기 (React)
        </a>
      </header>
    </div>
  );
}

export default App;