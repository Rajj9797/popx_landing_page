import './App.css';
import { useState } from 'react';
import LandingScreen from './components/LandingScreen/LandingScreen';
import SignupScreen from './components/SignupScreen/SignupScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');

  const goToSignup = () => setCurrentScreen('signup');
  const goToLanding = () => setCurrentScreen('landing');

  return (
    <div className="App">
      {currentScreen === 'landing' && <LandingScreen onSignupClick={goToSignup} />}
      {currentScreen === 'signup' && <SignupScreen onBackClick={goToLanding} />}
    </div>
  );
}

export default App;
