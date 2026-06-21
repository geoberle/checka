import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AppShell } from "./shared/AppShell";
import { AdminLayout } from "./admin/AdminLayout";
import { LearnerLayout } from "./learner/LearnerLayout";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/learner" replace />} />
          <Route path="learner" element={<LearnerLayout />} />
          <Route path="admin" element={<AdminLayout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
