import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import CoursesPage from './pages/CoursesPage';
import LibraryPage from './pages/LibraryPage';
import SettingsPage from './pages/SettingsPage';
import BlogPage from './pages/BlogPage';
import QuizzesPage from './pages/QuizzesPage';
import BadgesPage from './pages/BadgesPage';
import DiscoveryPage from './pages/DiscoveryPage';
import ProjectsPage from './pages/ProjectsPage';
import TeamPage from './pages/TeamPage';
import AIAssistantPage from './pages/AIAssistantPage';
import ServicesPage from './pages/ServicesPage';
import AchievementsPage from './pages/AchievementsPage';
import SavedPage from './pages/SavedPage';
import ComingSoonPage from './pages/ComingSoonPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import { useAppContext } from './contexts/AppContext';
import ProjectDetailPage from './pages/ProjectDetailPage';
import TeamDetailPage from './pages/TeamDetailPage';
import DiscoveryDetailPage from './pages/DiscoveryDetailPage';
import Chatbot from './components/Chatbot';

// Tools
import CodePlaygroundPage from './pages/tools/CodePlaygroundPage';
import NoteBuilderPage from './pages/tools/NoteBuilderPage';
import MindMapPage from './pages/tools/MindMapPage';
import ProjectPlannerPage from './pages/tools/ProjectPlannerPage';
import IdeaBoardPage from './pages/tools/IdeaBoardPage';
import DocumentAnalyzerPage from './pages/tools/DocumentAnalyzerPage';
import TemplateHubPage from './pages/tools/TemplateHubPage';
import SearchEnginePage from './pages/tools/SearchEnginePage';


const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useAppContext();

  return (
    <div className={`flex h-screen transition-colors duration-300 ${theme}`}>
      <Sidebar isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 md:p-8" style={{backgroundColor: 'var(--background)'}}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/quizzes" element={<QuizzesPage />} />
            <Route path="/badges" element={<BadgesPage />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/discovery/:id" element={<DiscoveryDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/team/:id" element={<TeamDetailPage />} />
            <Route path="/ai-assistant" element={<AIAssistantPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/saved" element={<SavedPage />} />
            
            {/* Tool Pages */}
            <Route path="/tools/code-playground" element={<CodePlaygroundPage />} />
            <Route path="/tools/notes" element={<NoteBuilderPage />} />
            <Route path="/tools/mindmap" element={<MindMapPage />} />
            <Route path="/tools/planner" element={<ProjectPlannerPage />} />
            <Route path="/tools/idea-board" element={<IdeaBoardPage />} />
            <Route path="/tools/analyzer" element={<DocumentAnalyzerPage />} />
            <Route path="/tools/templates" element={<TemplateHubPage />} />
            <Route path="/tools/search" element={<SearchEnginePage />} />

            {/* Other pages */}
            <Route path="/faq" element={<ComingSoonPage title="FAQ" />} />
            <Route path="/about" element={<ComingSoonPage title="About Us" />} />
            <Route path="/support" element={<ComingSoonPage title="Support" />} />
            <Route path="/contact" element={<ComingSoonPage title="Contact Us" />} />
            <Route path="/privacy" element={<ComingSoonPage title="Privacy & Terms" />} />
            <Route path="/news" element={<ComingSoonPage title="News" />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
      <Chatbot />
    </div>
  );
};

export default App;