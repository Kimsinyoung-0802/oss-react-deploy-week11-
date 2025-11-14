// src/App.js

import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>오늘의 TMI</h1>

        {/* 1절: 빨간색 */}
        <p style={{ color: "red" }}>
          동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세.
        </p>

        {/* 2절: 주황색 */}
        <p style={{ color: "orange" }}>
          남산위에 저 소나무 철갑을 두른 듯 바람서리 불변함은 우리 기상일세. 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세.
        </p>

        {/* 3절: 노란색 */}
        <p style={{ color: "yellow" }}>
          가을하늘 공활한데 높고 구름 없이 밝은 달은 우리 가슴 일편단심일세. 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세.
        </p>

        {/* 4절: 초록색 */}
        <p style={{ color: "green" }}>
          이 기상과 이 맘으로 충성을 다하여 괴로우나 즐거우나 나라 사랑하세. 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세.
        </p>

        <a
          className="App-link"
          href="https://github.com/Kimsinyoung-0802"
          target="_blank"
          rel="noopener noreferrer"
        >
          김신영의 GitHub (React 프로젝트)
        </a>
      </header>
    </div>
  );
}

export default App;