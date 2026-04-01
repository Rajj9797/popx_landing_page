import './App.css';
import { useState } from 'react';
import LandingScreen from './components/LandingScreen/LandingScreen';
import SignupScreen from './components/SignupScreen/SignupScreen';
import Profile from './components/Profile/Profile';
import LoginScreen from './components/LoginScreen/LoginScreen'

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');

  const goToSignup = () => setCurrentScreen('signup');
  const goToLanding = () => setCurrentScreen('landing');
  const goToProfile = () => setCurrentScreen('profile');
  const goTologin = () => setCurrentScreen('login');

  return (
    <div className="App">
      {currentScreen === 'landing' && <LandingScreen onSignupClick={goToSignup} onLoginClick={goTologin} />}
      {currentScreen === 'signup' && <SignupScreen onSubmitClick={goToProfile}/>}
      {currentScreen === 'profile' && <Profile onBackClick={goToLanding} />}
      {currentScreen === 'login' && <LoginScreen onSigninClick={goToProfile} />}
    </div>
  );
}

export default App;
