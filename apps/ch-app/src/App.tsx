import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AccountSummary } from '@repo/components';

export default function App() {
  return (
    <BrowserRouter>
      <div className="ch-app">
        <h1>CH App</h1>
        <Routes>
          <Route
            path="/"
            element={
              <AccountSummary accountId="ACC-001" balance="1,234.56">
                <p>CH App content.</p>
              </AccountSummary>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
