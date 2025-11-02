import { useState } from "react";

export default function QuizApp() {
  const questions = [
    {
      questionText: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      answer: "Paris",
    },
    {
      questionText: "Which language runs in a web browser?",
      options: ["Python", "C++", "Java", "JavaScript"],
      answer: "JavaScript",
    },
    {
      questionText: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Creative Style System",
        "Colorful Style Structure",
        "Computer Style Sheet",
      ],
      answer: "Cascading Style Sheets",
    },
    {
      questionText: "Who is the current reserve bank governor?",
      options: ["Narasimhan", "Rangarajan", "Bimal jalan", "Sanjay Malhotra"],
      answer: "Sanjay Malhotra",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  function handleAnswer(option) {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setIsQuizFinished(true);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">React Quiz App</h1>

        {!isQuizFinished ? (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              {questions[currentQuestion].questionText}
            </h2>

            <div className="grid grid-cols-1 gap-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="border border-gray-300 p-3 rounded-xl hover:bg-indigo-500 hover:text-white transition-all"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">Quiz Finished ✅</h2>
            <p className="mt-4 text-lg">Your Score: {score} / {questions.length}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 bg-indigo-600 text-white py-2 px-6 rounded-full hover:bg-indigo-700"
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
