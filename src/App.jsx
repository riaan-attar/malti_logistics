import HomePage from './pages/HomePage';
import useFramerBehaviors from './behaviors/useFramerBehaviors';

function App() {
  useFramerBehaviors();
  return <HomePage />;
}

export default App;
