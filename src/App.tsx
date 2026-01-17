import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import AuthLayout from './layouts/AuthLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import FolderView from './pages/FolderView';
import Shared from './pages/Shared';
import Starred from './pages/Starred';
import Recent from './pages/Recent';
import TrashPage from './pages/Trash';
import DocumentEditor from './pages/DocumentEditor';
import { Toaster } from 'sonner';

// Placeholder components for now
const NotFound = () => <div className="p-8">404 - Not Found</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="document/:id" element={<DocumentEditor />} />
          <Route path="settings" element={<Settings />} />
          <Route path="folder/:name" element={<FolderView />} />

          <Route path="shared" element={<Shared />} />
          <Route path="starred" element={<Starred />} />
          <Route path="recent" element={<Recent />} />
          <Route path="trash" element={<TrashPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  );
}

export default App;
