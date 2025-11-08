import axios from "axios";

// Your API Gateway's address
const API_GATEWAY_URL = "https://api-gateway-hd4j.onrender.com";

// 1. --- QUIZ-SERVICE Calls ---
const QUIZ_API_URL = `${API_GATEWAY_URL}/QUIZ-SERVICE/quiz`;

export const createQuiz = (quizDto) => {
  return axios.post(`${QUIZ_API_URL}/create`, quizDto);
};

export const getQuizQuestions = (quizId) => {
  return axios.get(`${QUIZ_API_URL}/get/${quizId}`);
};

export const submitQuiz = (quizId, responses) => {
  return axios.post(`${QUIZ_API_URL}/submit/${quizId}`, responses);
};

// 2. --- QUESTION-SERVICE Calls ---
const QUESTION_API_URL = `${API_GATEWAY_URL}/QUESTION-SERVICE/question`;

// --- THIS IS THE NEW FUNCTION ---
// Calls GET /question/categories
export const getQuizCategories = () => {
  return axios.get(`${QUESTION_API_URL}/categories`);
};

export const getAllQuestions = () => {
  return axios.get(`${QUESTION_API_URL}/allQuestions`);
};

export const addQuestion = (question) => {
  return axios.post(`${QUESTION_API_URL}/add`, question);
};
