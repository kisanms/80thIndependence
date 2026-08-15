import { useState } from 'react';

interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Which historic event marked Mahatma Gandhi's first major satyagraha in India in 1917?",
    options: ["Dandi Salt March", "Champaran Satyagraha", "Quit India Movement", "Kheda Satyagraha"],
    answer: 1,
    explanation: "The Champaran Satyagraha of 1917 in Bihar was Gandhi's first satyagraha movement in India to protect indigo farmers."
  },
  {
    id: 2,
    question: "Who gave the famous call 'Give me blood, and I shall give you freedom!'?",
    options: ["Bhagat Singh", "Subhas Chandra Bose", "Chandrashekhar Azad", "Lala Lajpat Rai"],
    answer: 1,
    explanation: "Netaji Subhas Chandra Bose rallied the Azad Hind Fauj in 1944 with this iconic battle cry."
  },
  {
    id: 3,
    question: "What year did India become a Sovereign Democratic Republic with the adoption of its Constitution?",
    options: ["15 August 1947", "26 January 1950", "26 November 1949", "2 October 1952"],
    answer: 1,
    explanation: "The Constitution came into effect on 26 January 1950, celebrated as Republic Day."
  },
  {
    id: 4,
    question: "Which ISRO mission made India the first nation to soft-land near the Moon's South Pole in 2023?",
    options: ["Chandrayaan-1", "Mangalyaan", "Chandrayaan-3", "Gaganyaan"],
    answer: 2,
    explanation: "Chandrayaan-3 landed the Vikram lander near the lunar South Pole on August 23, 2023."
  },
  {
    id: 5,
    question: "How many spokes are present in the Ashoka Chakra on the National Flag of India?",
    options: ["12", "18", "24", "36"],
    answer: 2,
    explanation: "The Ashoka Chakra has 24 spokes representing 24 virtue hours of progress and righteousness."
  }
];

export default function QuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === currentQ.answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
    setShowExplanation(false);
  };

  return (
    <section id="quiz" className="py-24 px-4 bg-slate-900 text-white relative">
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Interactive Challenge
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 mb-4 text-slate-100">
            Freedom Struggle Quiz
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Test your knowledge of India's 80-year journey and freedom fighters.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl relative">
          {!isFinished ? (
            <div>
              {/* Question Header & Counter */}
              <div className="flex justify-between items-center mb-6 text-xs font-mono">
                <span className="text-amber-400 font-bold">
                  Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-slate-500">Score: {score}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-8 leading-relaxed">
                {currentQ.question}
              </h3>

              {/* Options Grid */}
              <div className="space-y-3 mb-6">
                {currentQ.options.map((opt, idx) => {
                  let btnStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700";
                  if (selectedOption !== null) {
                    if (idx === currentQ.answer) {
                      btnStyle = "bg-emerald-600/30 border-emerald-500 text-emerald-300 font-bold";
                    } else if (idx === selectedOption) {
                      btnStyle = "bg-red-600/30 border-red-500 text-red-300 font-bold";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={selectedOption !== null}
                      className={`w-full p-4 rounded-xl border text-left text-sm transition-all duration-200 cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && idx === currentQ.answer && <span>✅</span>}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box */}
              {showExplanation && (
                <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-xs text-amber-200/90 mb-6">
                  <span className="font-bold block mb-1">Explanation:</span>
                  {currentQ.explanation}
                </div>
              )}

              {/* Next Button */}
              {selectedOption !== null && (
                <button
                  onClick={handleNext}
                  className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  {currentIdx + 1 === QUIZ_QUESTIONS.length ? 'View Final Score 🎉' : 'Next Question →'}
                </button>
              )}
            </div>
          ) : (
            /* Finished Scorecard */
            <div className="text-center py-6">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-3xl font-black text-slate-100 mb-2">Quiz Completed!</h3>
              <p className="text-lg text-amber-400 font-mono font-bold mb-6">
                You scored {score} out of {QUIZ_QUESTIONS.length}
              </p>

              <p className="text-sm text-slate-300 max-w-md mx-auto mb-8">
                {score === 5 ? 'Perfect score! You are a true scholar of India’s freedom journey 🇮🇳' : 'Great effort! Keep discovering the epic history of freedom.'}
              </p>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleRestart}
                  className="px-6 py-3 rounded-full bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition-colors"
                >
                  Retake Quiz 🔄
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
