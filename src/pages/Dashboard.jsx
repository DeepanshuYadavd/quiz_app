import React, { useEffect, useState } from "react";
import animationData from "../assets/robot.json";
import Lottie from "lottie-react";
const Dashboard = () => {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  let timer;
  useEffect(() => {
    if (currentIndex !== null) {
      if (currentIndex > quizData.length - 1) {
        return;
      }
      timer = setTimeout(() => {
        setTime(time - 1);
      }, 1000);
      if (time === 0) {
        setTime(10);
        setCurrentIndex(currentIndex + 1);
      }
      () => clearTimeout(timer);
    }
  }, [time]);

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
    setTime(10);
    setCurrentIndex(0);
  };

  const handleAnswer = (ans) => {
    if (quizData[currentIndex].answer === ans) {
      setScore((prev) => prev + 1);
    }
    setCurrentIndex((prev) => prev + 1);
    clearTimeout(timer);
    setTime(10);
  };

  if (currentIndex > quizData.length - 1) {
    return (
      <>
        <div className="result-main">
          <div className="element">
            <Lottie animationData={animationData} loop={true} />
          </div>
          {/*  npm i lottie-react */}
          <div className="result">
            <h1>Quiz Finished!!!!!</h1>
            <h2>
              Your Score{" "}
              <span>
                {score}/{quizData.length}
              </span>
            </h2>
          </div>
        </div>
      </>
    );
  }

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
              <h1>{time}</h1>
              <h1>
                <span>Q.{currentIndex + 1} </span>
                {quizData[currentIndex].question}
              </h1>
              <div className="quiz-options">
                {quizData[currentIndex].options?.map((item) => {
                  return (
                    <button onClick={() => handleAnswer(item)}>{item}</button>
                  );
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
