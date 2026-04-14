"use client";

import { Box, Container, Typography } from "@mui/material";
import Chatbot from "@/components/chat/Chatbot";

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ height: "90vh", border: "1px solid #ddd", borderRadius: 3 }}>
        <Chatbot />
      </Box>
    </Container>
  );
}
