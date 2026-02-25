import { BrowserRouter } from 'react-router-dom';
import Layout from '../component/Layout';
import AppRoutes from './AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
}

export default App;