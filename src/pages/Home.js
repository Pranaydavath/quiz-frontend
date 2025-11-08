import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createQuiz, getQuizCategories } from "../services/apiService";
import Loader from "../components/Loader";
import { toast } from "react-toastify";
import {
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
  Typography,
} from "@mui/material";

function Home() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [numQ, setNumQ] = useState(5);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true); // Start loading to fetch categories
  const navigate = useNavigate();

  // Load categories from your backend when the page loads
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getQuizCategories();
        setCategories(response.data);
        if (response.data.length > 0) {
          setCategory(response.data[0]); // Default to the first category
        }
        setLoading(false);
      } catch (err) {
        toast.error("Failed to load quiz categories.");
        console.error(err);
        setLoading(false);
      }
    };
    fetchCategories();
  }, []); // The empty array [] means this runs once on page load

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category) {
      toast.error("Please select a category.");
      return;
    }

    setLoading(true);

    const quizDto = {
      categoryName: category,
      numQuestions: numQ,
      title: title || `${category} Quiz`, // Auto-generate a title if empty
    };

    try {
      const response = await createQuiz(quizDto);
      const quizId = response.data.id;
      toast.success("Quiz created successfully!");
      navigate(`/quiz/${quizId}`);
    } catch (err) {
      toast.error("Error creating quiz. Please try again.");
      console.error(err);
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="page-container">
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ color: "#1a237e", fontWeight: "600" }}
      >
        Create Your Quiz
      </Typography>
      <Box
        component="form"
        className="quiz-form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          marginTop: "20px",
        }} // MUI styling
      >
        <TextField
          label="Quiz Title (Optional)"
          variant="outlined"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <FormControl fullWidth>
          <InputLabel id="category-select-label">Category</InputLabel>
          <Select
            labelId="category-select-label"
            value={category}
            label="Category"
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          label="Number of Questions"
          type="number"
          variant="outlined"
          value={numQ}
          onChange={(e) => setNumQ(parseInt(e.target.value))}
          InputProps={{ inputProps: { min: 1, max: 50 } }}
          required
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{ padding: "15px", fontSize: "1.1rem" }}
        >
          Start Quiz
        </Button>
      </Box>
    </div>
  );
}

export default Home;
