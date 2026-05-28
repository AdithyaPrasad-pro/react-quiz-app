import { useState } from "react";

function App(){
  const questions = [
    {
      question: "What is the capital of India?",
      options: ["Delhi","Mumbai","Chennai","Kolkata"],answer:"Delhi"},{
      question: "Which language is used in React?",
      options: ["Python","Java","JavaScript","C++"],answer: "JavaScript"
    },{
      question: "2 + 2 = ?",
      options: [
        "3",
        "4",
        "5",
        "6"
      ],
      answer: "4"
    }

  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const[score,setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  function handleAnswer(option){
    setSelectedAnswer(option);
    if(option === questions[currentQuestion].answer){setScore(score+1);}
    setTimeout(()=> {setCurrentQuestion(currentQuestion +1);
      setSelectedAnswer(null);
    },1000);

  }
  function restartQuiz(){
    setCurrentQuestion(0);
    setScore(0);
  }
  const progress = ((currentQuestion) / questions.length)*100;
  return(
    <div className="container">
      {
        currentQuestion < questions.length
        ?(
          <div>
            <h1>Quiz App</h1>
            <div className="progress-bar">
              <div className="progress" style={{width: `${progress}%`}}>
                </div>
              </div> 
            <h2>
              {
                questions[currentQuestion].question
              }
            </h2>
            <div className="options">
            {
              questions[currentQuestion].options.map((option,index)=>(
                <button key={index} 
                  onClick={() =>
                     handleAnswer(option)
                  }
                  style={{

                        background:

                      selectedAnswer

                      ? option ===
                        questions[currentQuestion].answer

                        ? "#22c55e"

                        : option === selectedAnswer

                        ? "#ef4444"

                        : ""

                      : ""

}}
                  >{option}</button>
              ))
            }
            </div>
            </div>

          
        )
        : (
          <div className="score-box">
            <h1>Quiz Finished</h1>
            <h2>Score: {score}/{questions.length}</h2>
            <button onClick={restartQuiz}>
              Restart Quiz
            </button>
            </div>
        )
      }
    </div>

  );
    }
export default App;