import Button from "./Components/Button";
import Options from "./Components/Options";
import Question from "./Components/Question";
import Result from "./Components/Result";
import { getRandomQuestions } from "./Components/Assets/data";
import { useState, useRef, useEffect } from "react";

//===============================================================//

function App() {
  let [questions, setQuestions] = useState(getRandomQuestions());
  let [index, setIndex] = useState(0);
  let [quizz, setQuizz] = useState(questions[index]);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);
  let [lock, setLock] = useState(false);
  let [timer, setTimer] = useState(10);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);
  let optArr = [option1, option2, option3, option4];

  //===============================================================//
  // Timer Effect
  //===============================================================//

  useEffect(() => {
    if (!lock && !result && timer > 0) {
      const countdown = setTimeout(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(countdown);
    }

    if (timer === 0 && !lock) {
      setLock(true);
      optArr[quizz.ans - 1].current.classList.add("correct");
    }
  }, [timer, lock, result]);

  //===============================================================//
  // Check Answer Function
  //===============================================================//

  const checkAns = (e, ansQuizz) => {
    if (lock === false) {
      if (quizz.ans === ansQuizz) {
        e.target.classList.add("correct");
        setLock(true);
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        optArr[quizz.ans - 1].current.classList.add("correct");
      }
    }
  };

  //===============================================================//
  // Next Question Function
  //===============================================================//

  const nextQuizz = () => {
    if (lock === true) {
      if (index === questions.length - 1) {
        setResult(true);
        return;
      }

      setIndex((prev) => prev + 1);
      setQuizz(questions[index + 1]);
      setLock(false);
      setTimer(10);

      optArr.forEach((opt) => {
        opt.current.classList.remove("correct");
        opt.current.classList.remove("wrong");
      });
    }
  };

  //===============================================================//
  // Reset Quiz Function
  //===============================================================//

  const resetQuiz = () => {
    const newQuestions = getRandomQuestions();
    setQuestions(newQuestions);
    setIndex(0);
    setQuizz(newQuestions[0]);
    setScore(0);
    setResult(false);
    setLock(false);
    setTimer(10);
  };

  //===============================================================//
  // Render
  //===============================================================//

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 p-8">
      
      <div className="container w-160 min-h-fit m-auto bg-white shadow-2xl text-[#262626] flex flex-col gap-8 rounded-2xl py-14 px-16 animate-fadeIn">
        
        {result ? (
          <Result 
            score={score} 
            totalQuestions={questions.length} 
            resetQuiz={resetQuiz} 
          />
        ) : (
          <>
            <Question 
              Quizz={quizz} 
              index={index} 
              timer={timer} 
            />
            
            <Options 
              Quizz={quizz} 
              checkAns={checkAns} 
              optarr={optArr} 
            />
            
            <Button 
              index={index} 
              data={questions} 
              nextQuizz={nextQuizz} 
              lock={lock} 
            />
          </>
        )}
        
      </div>
      
    </div>
  );
}

export default App;