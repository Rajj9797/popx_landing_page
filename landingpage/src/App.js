import './App.css';
import { useState } from 'react';
import LandingScreen from './components/LandingScreen/LandingScreen';
import SignupScreen from './components/SignupScreen/SignupScreen';
import Profile from './components/Profile/Profile';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');

  const goToSignup = () => setCurrentScreen('signup');
  const goToLanding = () => setCurrentScreen('landing');
  const goToProfile = () => setCurrentScreen('profile');

  return (
    <div className="App">
      {currentScreen === 'landing' && <LandingScreen onSignupClick={goToSignup} />}
      {currentScreen === 'signup' && <SignupScreen onSubmitClick={goToProfile} />}
      {currentScreen === 'profile' && <Profile onBackClick={goToLanding} />}
    </div>
  );
}

export default App;
