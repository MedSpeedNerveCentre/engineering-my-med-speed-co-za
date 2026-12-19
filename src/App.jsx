import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/AuthContext";
import SiteLayout from "@/components/site/SiteLayout";
import Landing from "@/pages/Landing";
import Directory from "@/pages/Directory";
import DirectoryProfile from "@/pages/DirectoryProfile";
import Ecosystem from "@/pages/Ecosystem";
import RequestAccess from "@/pages/RequestAccess";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Mfa from "@/pages/Mfa";
import Tasks from "@/pages/Tasks";
import PageNotFound from "@/pages/PageNotFound";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/directory/:id" element={<DirectoryProfile />} />
            <Route path="/ecosystem" element={<Ecosystem />} />
            <Route path="/access" element={<RequestAccess />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/mfa" element={<Mfa />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}