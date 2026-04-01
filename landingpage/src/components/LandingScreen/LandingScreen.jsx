import React from "react";
import './LandingScreen.css';


function LandingScreen({ onSignupClick, onLoginClick }) {
    return (
        <div className="main-container">
            <div className="text-container">
                <h1>Welcome to PopX</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>

                <button className="create-button" onClick={onSignupClick}>Create Account</button>
                <button className="login-button" onClick={onLoginClick}>Already Registered? Login</button>
            </div>

        </div>
    )

}

export default LandingScreen;