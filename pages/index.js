import { useState } from 'react';
import Head from 'next/head';
import Header from '@components/Header';
import Footer from '@components/Footer';
import Quiz from '@components/Quiz';
import { topics } from '../data/quizData';

export default function Home() {
  const [gameState, setGameState] = useState('home'); // 'home', 'playing'

  const startQuiz = () => {
    setGameState('playing');
  };

  const handleRestart = () => {
    setGameState('home');
  };

  return (
    <div className="container">
      <Head>
        <title>Trivia Quiz | Test Your Knowledge</title>
        <meta name="description" content="A neo-brutalist trivia quiz covering NBA, Computer History, Pop Culture, and Star Wars" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        {gameState === 'home' && (
          <>
            <Header
              title="Trivia Quiz"
              subtitle="Test your knowledge across 4 exciting topics"
            />

            <div className="topic-grid">
              {topics.map((topic) => (
                <div key={topic.id} className={`topic-card ${topic.colorClass}`}>
                  <span className="emoji">{topic.emoji}</span>
                  <h3>{topic.name}</h3>
                </div>
              ))}
            </div>

            <button className="btn btn-large" onClick={startQuiz}>
              Start Quiz
            </button>
          </>
        )}

        {gameState === 'playing' && (
          <Quiz onRestart={handleRestart} />
        )}
      </main>

      <Footer />
    </div>
  );
}
