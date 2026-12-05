import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export default function App() {
  return (
    // LazyMotion + `m` components ship only the features used (animations, variants, in-view).
    // reducedMotion="user": with the OS setting on, animations drop movement and keep only fades.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}
