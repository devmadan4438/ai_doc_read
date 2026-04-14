"use client";

import { Box, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { useState, KeyboardEvent } from "react";

/* ================= TYPES ================= */


interface ChatInputProps {
  onSend: (message: string) => void;
  loading: boolean;
  disabled?: boolean;
}

/* ================= COMPONENT ================= */

export default function ChatInput({ onSend, loading, disabled }: ChatInputProps) {
  const [input, setInput] = useState<string>("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault(); // prevent newline
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        p: 2,
        borderTop: "1px solid #eee",
        display: "flex",
        gap: 1,
      }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder="Ask about your document..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled || loading}
      />

      <LoadingButton
      disabled={disabled || loading} 
        variant="contained"
        loading={loading}
        onClick={handleSend}
      >
        Send
      </LoadingButton>
    </Box>
  );
}