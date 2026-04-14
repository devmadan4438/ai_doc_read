"use client";

import { Box, Typography } from "@mui/material";

export default function ChatHeader({ text = 'AI Assistant' }) {
  return (
    <Box
      sx={{
        p: 2,
        borderBottom: "1px solid #eee",
        background: "#fafafa",
      }}
    >
      <Typography variant="h6">{text}</Typography>
    </Box>
  );
}