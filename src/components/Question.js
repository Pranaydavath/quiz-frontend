import React from "react";

function Question({ question, onAnswerSelect, selectedResponse }) {
  const options = [
    question.option1,
    question.option2,
    question.option3,
    question.option4,
  ];

  return (
    <div className="question-options">
      {options.map((option, index) => (
        <button
          key={index}
          className={`option-btn ${
            selectedResponse === option ? "selected" : ""
          }`}
          onClick={() => onAnswerSelect(question.id, option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;
