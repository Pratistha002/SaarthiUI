import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import PricingPage from "./PricingPage";
import JobPage from "./JobPage";
import ApplyPage from "./ApplyPage";
import PostJobPage from "./PostJobPage";
import ResumeTemplatesPage from "./ResumeTemplatesPage";
import ResumePersonalDetails from "./ResumePersonalDetails";
import ResumeEducationDetails from "./ResumeEducationDetails";
import ResumeExperienceDetails from "./ResumeExperienceDetails";
import ResumePreview from "./ResumePreview";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/job" element={<JobPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/post-job" element={<PostJobPage />} />
        <Route path="/resume/templates" element={<ResumeTemplatesPage />} />
        <Route path="/resume/personal/:templateId" element={<ResumePersonalDetails />} />
        <Route path="/resume/education/:templateId" element={<ResumeEducationDetails />} />
        <Route path="/resume/experience/:templateId" element={<ResumeExperienceDetails />} />
        <Route path="/resume/preview/:templateId" element={<ResumePreview />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
