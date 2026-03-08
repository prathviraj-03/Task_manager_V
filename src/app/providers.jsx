import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../modules/auth/context/AuthContext';

const Providers = ({ children }) => (
  <BrowserRouter> 
    <AuthProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '12px',
            padding: '12px 18px',
            fontSize: '14px',
            fontWeight: 500,
          },
        }}
      />
    </AuthProvider>
  </BrowserRouter>
);

export default Providers;
