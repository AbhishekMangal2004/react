import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  List,
  ListItem,
} from "@mui/material";

function Stopwatch() {
  const [time, setTime] = useState(0); // milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [loops, setLoops] = useState([]);

  // Timer logic with useEffect
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval); // cleanup
  }, [isRunning]);

  // Format ms to mm:ss:ms
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(2, "0")}`;
  };

  // Handlers
  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLoops([]);
  };
  const handleLoop = () => {
    if (isRunning) {
      setLoops((prev) => [...prev, time]);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 5, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        ⏱️ Stopwatch
      </Typography>

      <Typography variant="h2" sx={{ my: 3 }}>
        {formatTime(time)}
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 4 }}>
        {isRunning ? (
          <Button variant="contained" color="error" onClick={handleStop}>
            Stop
          </Button>
        ) : (
          <Button variant="contained" color="primary" onClick={handleStart}>
            Start
          </Button>
        )}
        <Button variant="outlined" onClick={handleLoop}>
          Loop
        </Button>
        <Button variant="contained" color="secondary" onClick={handleReset}>
          Restart
        </Button>
      </Box>

      <Typography variant="h6">Loops</Typography>
      {loops.length === 0 ? (
        <Typography color="text.secondary">No loops yet</Typography>
      ) : (
        <List>
          {loops.map((loop, index) => (
            <ListItem key={index}>
              Loop {index + 1}: {formatTime(loop)}
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
}

export default Stopwatch;
