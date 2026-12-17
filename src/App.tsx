import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { DocsPage } from "./pages/Docs";
import { DrillPage } from "./pages/Drill";
import { ExamPage } from "./pages/Exam";
import { FlashcardsPage } from "./pages/Flashcards";
import { FormulasPage } from "./pages/Formulas";
import { GlossaryPage } from "./pages/Glossary";
import { HistoryPage } from "./pages/History";
import { HomePage } from "./pages/Home";
import { LearnIndexPage, LessonPage } from "./pages/Learn";
import { MistakesPage } from "./pages/Mistakes";
import { PracticePage } from "./pages/Practice";
import { ProgressProvider } from "./progress";

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnIndexPage />} />
            <Route path="/learn/:id" element={<LessonPage />} />
            <Route path="/exam" element={<ExamPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/drill" element={<DrillPage />} />
            <Route path="/mistakes" element={<MistakesPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/docs/:slug" element={<DocsPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/formulas" element={<FormulasPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/history/:id" element={<HistoryPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
  );
}
