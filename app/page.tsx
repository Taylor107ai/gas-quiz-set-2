"use client";

import { useEffect, useMemo, useState } from "react";
import { questions } from "./questions";

const ORDER_KEY = "question-set-2-order";
const INDEX_KEY = "question-set-2-index";
const RANDOM_KEY = "question-set-2-random";
const ASSET_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function shuffle(ids: string[]) {
  const result = [...ids];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export default function Home() {
  const allIds = useMemo(() => questions.map((question) => question.id), []);
  const [order, setOrder] = useState(allIds);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerVisible, setAnswerVisible] = useState(false);
  const [randomMode, setRandomMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedRandom = localStorage.getItem(RANDOM_KEY) === "true";
    const savedIndex = Number(localStorage.getItem(INDEX_KEY) ?? "0");
    const savedOrder = JSON.parse(localStorage.getItem(ORDER_KEY) ?? "[]") as string[];
    const validSavedOrder =
      savedOrder.length === allIds.length &&
      savedOrder.every((id) => allIds.includes(id));

    setRandomMode(savedRandom);
    setOrder(validSavedOrder ? savedOrder : allIds);
    setCurrentIndex(
      Number.isFinite(savedIndex)
        ? Math.min(Math.max(savedIndex, 0), questions.length - 1)
        : 0,
    );
    setReady(true);
  }, [allIds]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    localStorage.setItem(INDEX_KEY, String(currentIndex));
    localStorage.setItem(RANDOM_KEY, String(randomMode));
  }, [currentIndex, order, randomMode, ready]);

  const currentQuestion =
    questions.find((question) => question.id === order[currentIndex]) ??
    questions[0];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase("zh-HK");
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];

    return questions.filter((question) =>
      `${question.unit} 第 ${question.number} 題 ${question.question}`
        .toLocaleLowerCase("zh-HK")
        .includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const goTo = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    setAnswerVisible(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleRandom = () => {
    const nextMode = !randomMode;
    setRandomMode(nextMode);
    setOrder(nextMode ? shuffle(allIds) : allIds);
    setCurrentIndex(0);
    setAnswerVisible(false);
    setSearchQuery("");
  };

  const selectSearchResult = (questionId: string) => {
    const resultIndex = order.indexOf(questionId);
    if (resultIndex === -1) return;

    setCurrentIndex(resultIndex);
    setAnswerVisible(false);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="quiz-shell">
      <section className="quiz-app" aria-busy={!ready}>
        <header className="topbar">
          <div>
            <p className="eyebrow">問題集 2</p>
            <h1>氣體裝置工程溫習</h1>
          </div>
          <button
            type="button"
            className="shuffle-button"
            aria-pressed={randomMode}
            aria-label={`隨機次序：${randomMode ? "開" : "關"}`}
            onClick={toggleRandom}
          >
            隨機次序：{randomMode ? "開" : "關"}
          </button>
        </header>

        <div className="progress-row" aria-label={`進度：第 ${currentIndex + 1} 題，共 ${questions.length} 題`}>
          <span>{currentIndex + 1} / {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        <section className="search-area" aria-label="搜尋題目">
          <label htmlFor="question-search">搜尋題目</label>
          <div className="search-row">
            <input
              id="question-search"
              type="search"
              inputMode="search"
              placeholder="輸入關鍵字，例如：回火"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-button"
                onClick={() => setSearchQuery("")}
              >
                清除
              </button>
            )}
          </div>

          {normalizedQuery && (
            <div className="search-results" aria-live="polite">
              <p className="search-count">
                {searchResults.length > 0
                  ? `搵到 ${searchResults.length} 題`
                  : "搵唔到相關題目"}
              </p>
              {searchResults.length > 0 && (
                <ul>
                  {searchResults.map((question) => (
                    <li key={question.id}>
                      <button
                        type="button"
                        onClick={() => selectSearchResult(question.id)}
                      >
                        <span>
                          {question.unit} · 第 {question.number} 題
                        </span>
                        {question.question}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>

        <article className="question-card">
          <div className="question-meta">
            <span className="unit-badge">{currentQuestion.unit}</span>
            <span>第 {currentQuestion.number} 題</span>
          </div>
          <h2>{currentQuestion.question}</h2>

          {!answerVisible ? (
            <button
              type="button"
              className="reveal-button"
              onClick={() => setAnswerVisible(true)}
            >
              睇答案
            </button>
          ) : (
            <section className="answer" aria-live="polite">
              <p className="answer-label">答案</p>
              {currentQuestion.answer &&
                (currentQuestion.bullets ? (
                  <ul>
                    {currentQuestion.answer.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <div className="answer-lines">
                    {currentQuestion.answer.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                ))}

              {currentQuestion.image && (
                <img
                  className="answer-diagram"
                  src={`${ASSET_BASE_PATH}${currentQuestion.image}`}
                  alt={currentQuestion.imageAlt ?? ""}
                />
              )}

              {currentQuestion.symbols && (
                <div className="symbol-grid">
                  {currentQuestion.symbols.map((symbol) => (
                    <figure key={symbol.label}>
                      <img
                        src={`${ASSET_BASE_PATH}${symbol.image}`}
                        alt={`${symbol.label}電路符號`}
                      />
                      <figcaption>{symbol.label}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}
        </article>

        <nav className="navigation" aria-label="題目導覽">
          <button
            type="button"
            className="secondary-button"
            disabled={isFirst}
            onClick={() => goTo(currentIndex - 1)}
          >
            ← 上一題
          </button>
          <button
            type="button"
            className="next-button"
            disabled={!answerVisible || isLast}
            onClick={() => goTo(currentIndex + 1)}
          >
            {isLast ? "最後一題" : "下一題 →"}
          </button>
        </nav>

        <p className="hint">
          {answerVisible
            ? isLast
              ? "已經溫到最後一題"
              : "睇完答案就去下一題"
            : "先自己諗，再撳答案"}
        </p>
      </section>
    </main>
  );
}
