import { Router, Route } from 'wouter';
import { Toaster } from 'sonner';
import LandingPage from './pages/LandingPage';
import GeneratorPage from './pages/GeneratorPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-carbon-950">
        <Route path="/" component={LandingPage} />
        <Route path="/app" component={GeneratorPage} />
      </div>
      <Toaster position="bottom-right" theme="dark" />
    </Router>
  );
}

export default App;
