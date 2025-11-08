import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getQuizQuestions, submitQuiz } from "../services/apiService";
import Question from "../components/Question";
import Loader from "../components/Loader";
import { toast } from "react-toastify";
import { Button, Typography, Box } from "@mui/material";

function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // For fatal page errors

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await getQuizQuestions(quizId);
        if (response.data.length === 0) {
          toast.error("No questions found for this quiz. Redirecting home.");
          navigate("/"); // Send back home
          return;
        }
        setQuestions(response.data);
        setUserAnswers(new Array(response.data.length).fill(null));
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch questions. Please try again.");
        toast.error("Failed to fetch questions. Please try again.");
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [quizId, navigate]);

  const handleAnswerSelect = (questionId, selectedResponse) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQIndex] = { id: questionId, response: selectedResponse };
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const finalResponses = userAnswers.filter((answer) => answer !== null);

    // Check if all questions were answered
    if (finalResponses.length < questions.length) {
      toast.warn("Please answer all questions before submitting.");
      setLoading(false);
      return;
    }

    try {
      const response = await submitQuiz(quizId, finalResponses);
      const score = response.data;
      navigate("/results", {
        state: { score: score, total: questions.length },
      });
    } catch (err) {
      toast.error("Error submitting quiz.");
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <p className="error-message">{error}</p>;
  if (questions.length === 0) return <p>No questions found for this quiz.</p>;

  const currentQuestion = questions[currentQIndex];
  const isLastQuestion = currentQIndex === questions.length - 1;

  return (
    <div className="page-container">
      <Typography variant="h5" component="h2" gutterBottom>
        {currentQuestion.questionTitle}
      </Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
        Question {currentQIndex + 1} of {questions.length}
      </Typography>

      <Question
        question={currentQuestion}
        onAnswerSelect={handleAnswerSelect}
        selectedResponse={userAnswers[currentQIndex]?.response}
      />

      <Box className="quiz-nav" sx={{ textAlign: "right", mt: 3 }}>
        {!isLastQuestion && (
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!userAnswers[currentQIndex]}
          >
            Next
          </Button>
        )}
        {isLastQuestion && (
          <Button
            variant="contained"
            color="success"
            onClick={handleSubmit}
            disabled={!userAnswers[currentQIndex]}
          >
            Submit Quiz
          </Button>
        )}
      </Box>
    </div>
  );
}

export default QuizPage;
