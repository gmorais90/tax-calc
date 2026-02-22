import './App.css';
import TaxCalculator from './components/TaxCalculator';
import ErrorBoundary from './components/ErrorBoundary';
import { text } from './utils/const';

function App() {
  return (
    <div className="flex items-center justify-center max-w-[800px] mx-auto">
      <div className="bg-gray-100 rounded-2xl shadow-lg p-10 flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold text-blue-600">{text.title}</h1>
        <p className="text-gray-500 text-lg">{text.subtitle}</p>
        <ErrorBoundary>
          <TaxCalculator />
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default App;
