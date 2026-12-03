import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/AuthContext";
import SeeYouSoon from "@/pages/SeeYouSoon";
import Tasks from "@/pages/Tasks";
import PageNotFound from "@/pages/PageNotFound";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SeeYouSoon />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}