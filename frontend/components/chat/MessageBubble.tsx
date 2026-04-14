"use client";

import { ChatMessage } from "@/types/chat";
import { Box, Typography } from "@mui/material";

export default function MessageBubble({ role, content }: ChatMessage) {
  const isUser = role === "user";

  return (
    <Box
      display="flex"
      justifyContent={isUser ? "flex-end" : "flex-start"}
    >
      <Box
        sx={{
          maxWidth: "70%",
          p: 1.5,
          borderRadius: 2,
          background: isUser ? "#1976d2" : "#f1f1f1",
          color: isUser ? "#fff" : "#000",
        }}
      >
        <Typography variant="body2">{content}</Typography>
      </Box>
    </Box>
  );
}