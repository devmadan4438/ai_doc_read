"use client";

import { Box, Container, Typography } from "@mui/material";
import ResumeBot from "@/components/resumeBot/ResumeBot";

export default function ChatPage() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ height: "90vh", border: "1px solid #ddd", borderRadius: 3 }}>
        <ResumeBot />
      </Box>
    </Container>
  );
}
