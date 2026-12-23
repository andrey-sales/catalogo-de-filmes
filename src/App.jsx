import { BrowserRouter as Router } from 'react-router';

import Header from './components/Header/index';
import Footer from './components/Footer/index';
import RoutesConfig from './RoutesConfig';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>    
        <Header />
        <RoutesConfig />
        <Footer />
    </Router>
  );
}

export default App;
