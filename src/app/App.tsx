import { useState } from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter } from 'react-router';
import { LoginScreen } from './components/LoginScreen';
import { AppLayout } from './layouts/AppLayout';
import { appTheme } from './theme';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <ConfigProvider theme={appTheme}>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ConfigProvider>
  );
}
