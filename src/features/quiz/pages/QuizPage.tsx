import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { catResults, quizQuestions } from "../data/quizData";
import type { CatResult, CatTraits } from "../types/quizTypes";

import QuizOptionCard from "../components/QuizOptionCard";
import QuizProgress from "../components/QuizProgress";

const initialScores: CatTraits = {
  energy: 0,
  curiosity: 0,
  affection: 0,
  independence: 0,
};

const getCatResult = (scores: CatTraits) => {
    const maxScores = quizQuestions.reduce(
      (total, question) => {
        const questionMax = {
          energy: Math.max(...question.options.map((o) => o.scores.energy)),
          curiosity: Math.max(...question.options.map((o) => o.scores.curiosity)),
          affection: Math.max(...question.options.map((o) => o.scores.affection)),
          independence: Math.max(
            ...question.options.map((o) => o.scores.independence)
          ),
        };
  
        return {
          energy: total.energy + questionMax.energy,
          curiosity: total.curiosity + questionMax.curiosity,
          affection: total.affection + questionMax.affection,
          independence: total.independence + questionMax.independence,
        };
      },
      { ...initialScores }
    );
  
    const normalizedScores = {
      energy: scores.energy / (maxScores.energy || 1),
      curiosity: scores.curiosity / (maxScores.curiosity || 1),
      affection: scores.affection / (maxScores.affection || 1),
      independence: scores.independence / (maxScores.independence || 1),
    };
  
    return catResults.reduce((best, current) => {
      const getDistance = (traits: CatTraits) =>
        Math.sqrt(
          (normalizedScores.energy - traits.energy) ** 2 +
          (normalizedScores.curiosity - traits.curiosity) ** 2 +
          (normalizedScores.affection - traits.affection) ** 2 +
          (normalizedScores.independence - traits.independence) ** 2
        );
  
      return getDistance(current.traits) < getDistance(best.traits)
        ? current
        : best;
    });
  };

const QuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [scores, setScores] = useState<CatTraits>(initialScores);
  const [isFinished, setIsFinished] = useState(false);
  const [result, setResult] = useState<CatResult | null>(null);

  const shouldReduceMotion = useReducedMotion();

  const question = quizQuestions[currentQuestion];
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;

const handleNext = () => {
  if (selectedOption === null) return;

  const selectedScores = question.options[selectedOption].scores;

  const updatedScores = {
    energy: scores.energy + selectedScores.energy,
    curiosity: scores.curiosity + selectedScores.curiosity,
    affection: scores.affection + selectedScores.affection,
    independence: scores.independence + selectedScores.independence,
  };

  setScores(updatedScores);

  if (isLastQuestion) {
    setResult(getCatResult(updatedScores));
    setIsFinished(true);
    return;
  }

  setCurrentQuestion((prev) => prev + 1);
  setSelectedOption(null);
};

const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScores(initialScores);
    setResult(null);
    setIsFinished(false);
  };

  const animationDuration = shouldReduceMotion ? 0 : 0.3;

  return (
    <Box
      sx={{
        position:"relative",
        "overflow":"hidden",
        minHeight: "80vh",
        py: { xs: 4, md: 7 },
        background: (theme) =>
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, #FFF8F0 0%, #FFF0F4 100%)"
            : "linear-gradient(180deg, #29242D 0%, #332A35 100%)",
      }}
    >
        <Box
  aria-hidden="true"
  sx={{
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    opacity: theme => theme.palette.mode === "dark" ? 0.35 : 0.7,
  }}
>
  {["✨", "♡", "🐾", "✦", "♡", "✧"].map((item, index) => (
    <motion.span
      key={index}
      animate={{
        y: [0, -25, 0],
        x: [0, index % 2 === 0 ? 12 : -12, 0],
        rotate: [0, 15, -15, 0],
      }}
      transition={{
        duration: 4 + index,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.5,
      }}
      style={{
        position: "absolute",
        left: `${10 + index * 15}%`,
        top: `${12 + (index % 3) * 28}%`,
        fontSize: index % 2 === 0 ? 27 : 20,
      }}
    >
      {item}
    </motion.span>
  ))}
</Box>
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Stack spacing={3} sx={{alignItems:"center"}}>

          {/* Header */}
          <Stack sx={{alignItems:"center"}} spacing={1}>
            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: "20px",
                display: "grid",
                placeItems: "center",
                bgcolor: "primary.light",
                color: "primary.contrastText",
              }}
            >
              <PetsRoundedIcon sx={{ fontSize: 30 }} />
            </Box>

            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: "1.7rem", sm: "2.2rem" },
                textAlign:"center",
                fontWeight:700
              }}
            >
              Which Cat Are You?
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ maxWidth: 360  , textAlign:"center"}}
            >
              Answer a few little questions and discover your feline
              personality!
            </Typography>
          </Stack>

          {!isFinished ? (
            <Paper
              elevation={0}
              sx={{
                width: "100%",
                p: { xs: 2.5, sm: 4 },
                borderRadius: 5,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Stack spacing={3}>

                <QuizProgress
                  current={currentQuestion + 1}
                  total={quizQuestions.length}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={question.id}
                    initial={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : 25,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : -25,
                    }}
                    transition={{ duration: animationDuration }}
                  >
                    <Stack spacing={3}>
                      <Box>
                        <Typography
                          variant="overline"
                          color="primary.main"
                          sx={{fontWeight:800}}
                        >
                          QUESTION {currentQuestion + 1}
                        </Typography>

                        <Typography
                          variant="h5"
                          sx={{
                            mt: 1,
                            fontSize: {
                              xs: "1.25rem",
                              sm: "1.5rem",
                            },
                            lineHeight: 1.5,
                            fontWeight:800
                          }}
                        >
                          {question.question}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 1 }}
                        >
                          Choose the answer that feels most like you.
                        </Typography>
                      </Box>

                      <Stack spacing={1.5}>
                        {question.options.map((option, index) => (
                          <QuizOptionCard
                            key={`${question.id}-${index}`}
                            text={option.text}
                            index={index}
                            selected={selectedOption === index}
                            onClick={() => setSelectedOption(index)}
                          />
                        ))}
                      </Stack>
                    </Stack>
                  </motion.div>
                </AnimatePresence>

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={selectedOption === null}
                  onClick={handleNext}
                  endIcon={
                    isLastQuestion ? (
                      <AutoAwesomeRoundedIcon />
                    ) : (
                      <ArrowForwardRoundedIcon />
                    )
                  }
                  sx={{
                    py: 1.5,
                    borderRadius: 3,
                    fontWeight: 800,
                    textTransform: "none",
                  }}
                >
                  {isLastQuestion ? "Reveal My Cat!" : "Next Question"}
                </Button>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{textAlign:"center"}}
                >
                  Don't overthink it. Just follow your instincts!
                </Typography>
              </Stack>
            </Paper>
         ) : result ? (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ width: "100%" }}
            >
              <Paper
                elevation={0}
                sx={{
                  width: "100%",
                  p: { xs: 2.5, sm: 4 },
                  borderRadius: 5,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                  textAlign: "center",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Stack sx={{alignItems:"center"}} spacing={2.5} >
                  <Typography
                    variant="overline"
                    color="primary.main"
                    sx={{fontWeight:900 , letterSpacing:2}}
                  >
                    YOUR FELINE PERSONALITY
                  </Typography>
          
                  <Typography
                    variant="h4"
                    sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } , fontWeight:900}}
                  >
                    You're {result.name}!
                  </Typography>
          
                  {/* Animated Cat */}
                  <Box
                    sx={{
                      width: { xs: 220, sm: 280 },
                      height: { xs: 220, sm: 280 },
                      display: "grid",
                      placeItems: "center",
                      position: "relative",
                      borderRadius: "50%",
                      bgcolor: "action.hover",
                    }}
                  >
                    <motion.img
                      src={result.image}
                      alt={result.name}
                      initial={{ opacity: 0, scale: 0.65, rotate: -8 }}
                      animate={{
                        opacity: 1,
                        scale: [1, 1.05, 1],
                        rotate: [0, 3, -3, 0],
                        y: [0, -9, 0],
                      }}
                      transition={{
                        opacity: { duration: 0.5 },
                        scale: { duration: 3, repeat: Infinity },
                        rotate: { duration: 5, repeat: Infinity },
                        y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      }}
                      style={{
                        width: "90%",
                        height: "90%",
                        objectFit: "contain",
                        zIndex: 1,
                      }}
                    />
          
                    <motion.span
                      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                      style={{
                        position: "absolute",
                        top: 18,
                        right: 25,
                        fontSize: 27,
                      }}
                    >
                      ✨
                    </motion.span>
          
                    <motion.span
                      animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      style={{
                        position: "absolute",
                        bottom: 25,
                        left: 22,
                        fontSize: 25,
                      }}
                    >
                      💗
                    </motion.span>
                  </Box>
          
                  <Box>
                    <Typography color="text.secondary" sx={{fontWeight:600}}>
                      Your cat breed
                    </Typography>
                    <Typography variant="h5" sx={{fontWeight:900}} color="primary.main">
                      {result.breed}
                    </Typography>
                  </Box>
          
                  <Typography
                    color="text.secondary"
                    sx={{ maxWidth: 400, lineHeight: 1.9 }}
                  >
                    {result.description}
                  </Typography>
          
                  <Box
                    sx={{
                      width: "100%",
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 1.5,
                      textAlign: "left",
                    }}
                  >
                    {[
                      { label: "Fur color", value: result.color, icon: "🎨" },
                      { label: "Dream home", value: result.home, icon: "🏡" },
                    ].map((item) => (
                      <Box
                        key={item.label}
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          bgcolor: "action.hover",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {item.icon} {item.label}
                        </Typography>
                        <Typography  sx={{ mt: 0.5 , fontWeight:700}}>
                          {item.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
          
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<RestartAltRoundedIcon />}
                    onClick={handleRestart}
                    sx={{
                      py: 1.5,
                      borderRadius: 3,
                      fontWeight: 800,
                      textTransform: "none",
                    }}
                  >
                    Discover Another Cat
                  </Button>
                </Stack>
              </Paper>
            </motion.div>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
};

export default QuizPage;