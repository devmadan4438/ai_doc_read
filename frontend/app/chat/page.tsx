"use client";

import { Box, Container, Typography } from "@mui/material";
import Chatbot from "@/components/chat/Chatbot";

export default function ChatPage() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* <Typography variant="h4" fontWeight="bold" mb={2}>
        AI Doc Chat
      </Typography> */}

      <Box sx={{ height: "80vh", border: "1px solid #ddd", borderRadius: 3 }}>
        <Chatbot />
      </Box>
    </Container>
  );
}
