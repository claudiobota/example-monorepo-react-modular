import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CaseCard } from '@repo/components';

export default function App() {
  return (
    <BrowserRouter>
      <div className="apac-app">
        <h1>APAC App</h1>
        <Routes>
          <Route
            path="/"
            element={
              <CaseCard title="Welcome" id="case-1">
                <p>APAC App content.</p>
              </CaseCard>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
