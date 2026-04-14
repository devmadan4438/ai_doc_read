"use client";

import { Box, CircularProgress } from "@mui/material";
import MessageBubble from "./MessageBubble";
import { ChatMessage } from "@/types/chat";

/* ================= TYPES ================= */

interface ChatMessagesProps {
  messages: ChatMessage[];
  loading: boolean;
}

/* ================= COMPONENT ================= */

export default function ChatMessages({
  messages,
  loading,
}: ChatMessagesProps) {
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      {messages.map((msg, index) => (
        <MessageBubble key={index} role={msg.role} content={msg.content}/>
      ))}

      {loading && <CircularProgress size={24} />}
    </Box>
  );
}