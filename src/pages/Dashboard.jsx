import React, { useState } from "react";

const Dashboard = () => {
  const [currentIndex, setCurrentIndex] = useState(null);
  const quizData = [
    {
      question: "Which planet is known as the 'Red Planet'?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "What is the capital city of France?",
      options: ["London", "Berlin", "Madrid", "Paris"],
      answer: "Paris",
    },
    {
      question: "Which element has the chemical symbol 'O'?",
      options: ["Gold", "Oxygen", "Iron", "Silver"],
      answer: "Oxygen",
    },
    {
      question: "What is the largest ocean on Earth?",
      options: [
        "Atlantic Ocean",
        "Indian Ocean",
        "Arctic Ocean",
        "Pacific Ocean",
      ],
      answer: "Pacific Ocean",
    },
    {
      question: "Who wrote the play 'Romeo and Juliet'?",
      options: [
        "Charles Dickens",
        "William Shakespeare",
        "Mark Twain",
        "Jane Austen",
      ],
      answer: "William Shakespeare",
    },
  ];

  const handleStartClick = () => {
    setCurrentIndex(0);
  };
  return (
    <>
      <div className="main">
        <h1>My Quiz</h1>
        {currentIndex === null ? (
          <>
            <button onClick={handleStartClick}>Start your Quiz</button>
          </>
        ) : (
          <>
            <div className="quiz-que">
              <h1>{quizData[currentIndex].question}</h1>
              <div className="quiz-options">
                {quizData[currentIndex].options?.map((item) => {
                  return <button>{item}</button>;
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Dashboard;
