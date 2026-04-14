"use client";

import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import { sendMessage, uploadFile } from "@/services/api/chatService";

/* ================= TYPES ================= */

type Role = "user" | "assistant";

export interface ChatMessage {
  role: Role;
  content: string;
  session_id?: String;
}

/* ================= COMPONENT ================= */

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);

  /* ================= FILE UPLOAD ================= */

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);

      await uploadFile(selectedFile);

      // optional: show system message
      setMessages([
        {
          role: "assistant",
          content: `File "${selectedFile.name}" uploaded. You can now start chatting.`,
        },
      ]);
    }
  };

  /* ================= CHAT ================= */

  const handleSend = async (text: string) => {
    if (!text.trim() || !file) return;

    const userMsg: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);

    try {
      setLoading(true);

      const res = await sendMessage({
         session_id: 'M1',
        question: text,
        filename: file.name, // send file reference
      });

      const botMsg: ChatMessage = {
        role: "assistant",
        content: res?.data?.answer ?? "No response",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error fetching response" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <Box display="flex" flexDirection="column" height="100%">
      <ChatHeader />

      {/* FILE UPLOAD BLOCK */}
      {!file && (
        <Box
          sx={{
            p: 3,
            textAlign: "center",
            borderBottom: "1px solid #eee",
          }}
        >
          <Typography mb={2}>
            Upload a document to start chatting
          </Typography>

          <Button variant="contained" component="label">
            Upload File
            <input
              type="file"
              hidden
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
            />
          </Button>
        </Box>
      )}

      {/* CHAT AREA */}
      <ChatMessages messages={messages} loading={loading} />

      {/* INPUT (DISABLED UNTIL FILE UPLOADED) */}
      <ChatInput
        onSend={handleSend}
        loading={loading}
        disabled={!file}
      />
    </Box>
  );
}