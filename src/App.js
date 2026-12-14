import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Home, Showcase, ToolPage } from './pages'
import { NavBar, Footer } from './components'

function App() {
  return (
  <Router>
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/showcase" element={<Showcase />} />
      <Route path="/showcase/:slug" element={<ToolPage />} />
      {/* Legacy routes */}
      <Route path="/survey-your-way" element={<Navigate to="/showcase/survey-your-way" replace />} />
      <Route path="/reptile" element={<Navigate to="/showcase/reptile" replace />} />
      <Route path="/sliders" element={<Navigate to="/showcase/sliders" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </Router>
  );
}

export default App;
