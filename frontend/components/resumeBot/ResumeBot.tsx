"use client";

import {
    Box,
    Button,
    Typography,
    Card,
    CardContent,
    TextField,
    Grid,
    Chip, LinearProgress
} from "@mui/material";
import { useState } from "react";
import ChatHeader from "../chat/ChatHeader";
import { analyzeResume } from "@/services/api/resumeService";

type Role = "user" | "assistant";

export interface ChatMessage {
    role: Role;
    content: string;
}

const getColor = (score: number) => {
    if (score > 75) return "success";
    if (score > 50) return "warning";
    return "error";
};

export default function ResumeBot() {
    const [loading, setLoading] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [analysis, setAnalysis] = useState<any>(null);
    const [jobDescription, setJobDescription] = useState("");

    /* ================= FILE UPLOAD + ANALYSIS ================= */

    const handleAnalyze = async () => {
        if (!file) return;

        setLoading(true);

        try {
            const res = await analyzeResume(file, jobDescription);
            setAnalysis(res.data.data);
        } catch (error) {
            console.error(error);
            alert("Error analyzing resume");
        } finally {
            setLoading(false);
        }
    };

    /* ================= UI ================= */

    return (
        <Box display="flex" flexDirection="column" height="100%">
            <ChatHeader />

            {/* UPLOAD + JD INPUT */}
            {!analysis && (
                <Box sx={{ p: 3, textAlign: "center" }}>
                    <Typography mb={2}>
                        Upload your CV & enter job description
                    </Typography>

                    <Button variant="contained" component="label">
                        Upload CV
                        <input
                            type="file"
                            hidden
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                        />
                    </Button>

                    {file && (
                        <Typography mt={2}>📄 {file.name}</Typography>
                    )}

                    <TextField
                        label="Job Description (optional)"
                        multiline
                        rows={4}
                        fullWidth
                        sx={{ mt: 2 }}
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    />

                    <Button
                        variant="contained"
                        sx={{ mt: 2 }}
                        disabled={!file || loading}
                        onClick={handleAnalyze}
                    >
                        {loading ? "Analyzing..." : "Analyze Resume"}
                    </Button>
                </Box>
            )}


            {/* RESULT */}
            {analysis && (
                <Box p={3}>
                    <Grid container spacing={3}>

                        {/* SUMMARY */}
                        <Grid item xs={12}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">🧠 Profile Summary</Typography>
                                    <Typography mt={1} color="text.secondary">
                                        {analysis.summary}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* SCORES */}
                        <Grid item xs={12} md={6}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">🎯 Match Score</Typography>
                                    <Typography variant="h4" fontWeight="bold">
                                        {analysis.match_score}%
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={analysis.match_score}
                                        sx={{ mt: 2, height: 8, borderRadius: 5 }}
                                    />
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">📄 ATS Score</Typography>
                                    <Typography variant="h4" fontWeight="bold">
                                        {analysis.ats_score}%
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={analysis.ats_score}
                                        color="success"
                                        sx={{ mt: 2, height: 8, borderRadius: 5 }}
                                    />
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* SKILLS */}
                        <Grid item xs={12} md={6}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">✅ Matched Skills</Typography>
                                    <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                                        {analysis.matched_skills?.map((skill: string, i: number) => (
                                            <Chip key={i} label={skill} color="success" />
                                        ))}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">🚫 Missing Skills</Typography>
                                    <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                                        {analysis.missing_skills?.length ? (
                                            analysis.missing_skills.map((skill: string, i: number) => (
                                                <Chip key={i} label={skill} color="error" />
                                            ))
                                        ) : (
                                            <Typography color="text.secondary">No gaps 🎉</Typography>
                                        )}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* BREAKDOWN */}
                        <Grid item xs={12}>
                            <Card sx={{ borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">📊 Detailed Breakdown</Typography>

                                    <Box mt={2}>
                                        <Typography>Section Score</Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={analysis.section_score * 100}
                                            sx={{ height: 6, borderRadius: 5, mb: 2 }}
                                        />

                                        <Typography>Keyword Score</Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={analysis.keyword_score * 100}
                                            sx={{ height: 6, borderRadius: 5, mb: 2 }}
                                        />

                                        <Typography>Experience Score</Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={analysis.experience_score * 100}
                                            sx={{ height: 6, borderRadius: 5 }}
                                        />
                                    </Box>
                                </CardContent>
                            </Card>
                            <Card sx={{ mt: 2, borderRadius: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">✨ AI Improved Resume</Typography>

                                    <Box
                                        sx={{
                                            mt: 2,
                                            p: 2,
                                            background: "#f5f5f5",
                                            borderRadius: 2,
                                            maxHeight: 300,
                                            overflow: "auto",
                                            whiteSpace: "pre-line",
                                        }}
                                    >
                                        {analysis.improved_resume}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* ACTION */}
                        <Grid item xs={12}>
                            <Box textAlign="center">
                                <Button
                                    variant="outlined"
                                    onClick={() => {
                                        setFile(null);
                                        setAnalysis(null);
                                    }}
                                >
                                    Upload Another CV
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            )}
        </Box>
    );
}