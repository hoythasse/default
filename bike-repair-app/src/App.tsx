import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { RepairLibrary } from './pages/RepairLibrary';
import { RepairDetail } from './pages/RepairDetail';
import { ToolGlossary } from './pages/ToolGlossary';
import { DiagnosticTool } from './pages/DiagnosticTool';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/repairs" element={<RepairLibrary />} />
            <Route path="/repairs/:slug" element={<RepairDetail />} />
            <Route path="/tools" element={<ToolGlossary />} />
            <Route path="/diagnostic" element={<DiagnosticTool />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
