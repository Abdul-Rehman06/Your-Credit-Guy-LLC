import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { AssessmentFlow } from "./pages/AssessmentFlow";
import { ComingSoon } from "./pages/ComingSoon";
import { CustomCursor } from "./components/CustomCursor";
import { SmoothScroll } from "./components/SmoothScroll";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { BackToTop } from "./components/BackToTop";
import { Toaster } from "sonner";
import { useState } from "react";
import { Loader } from "./components/Loader";
import { AnimatePresence } from "framer-motion";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <ScrollProgressBar />
      <CustomCursor />
      <BackToTop />
      <Toaster position="top-center" />
      
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assessment" element={<AssessmentFlow />} />
          {/* Catch-all route for any undefined paths to show Coming Soon */}
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      )}
    </SmoothScroll>
  );
}

export default App;