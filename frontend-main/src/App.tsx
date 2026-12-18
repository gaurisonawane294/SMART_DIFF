import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FileUpload from './pages/FileUpload';
import ComparisonResult from './pages/ComparisonResult';
import SummaryDashboard from './pages/SummaryDashboard';
import Chatbot from './components/Chatbot';
import FeatureSelect from './pages/FeatureSelect';
import ProductCompare from "./ProductCompare";  /*new change 8/4*/ 
import BulkComparison from "./BulkComparison";
import BulkResult from "./pages/BulkResult";
import UrlUpload from "./pages/UrlUpload";
import Codecompare from "./pages/Codecompare";
import CodeComparisonResult from "./pages/CodeComparisonResult";


function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeatureSelect />} />
            <Route path="/product-compare" element={<ProductCompare />} /> 
            <Route path="/bulk" element={<BulkComparison />} />
            <Route path="/bulk-result" element={<BulkResult />} />
            <Route path="/url-upload/:type" element={<UrlUpload />} />
            <Route path="/code-compare" element={<Codecompare />} />
            <Route path="/code-result" element={<CodeComparisonResult />} />
            <Route path="/upload/:type" element={<FileUpload />} />
            <Route path="/comparison" element={<ComparisonResult />} />
            <Route path="/dashboard" element={<SummaryDashboard />} />
            
          </Routes>
        </main>
        <Footer />
      </div>
      <Chatbot />
    </Router>
  );
}

export default App;
