import React, { useState } from "react";
import './LoginScreen.css';

function LoginScreen({ onSigninClick }) {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { id, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [type === 'radio' ? 'isAgency' : id]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        onSigninClick();
    };

    return (
        <div className="login-main-container">
            <h1 className="login-head">Signin to your PopX account</h1>
            
            <form onSubmit={handleSubmit}>

                <div className="coolinput">
                    <label className="text" htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        className="input" 
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="coolinput">
                    <label className="text" htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        className="input" 
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="login-screen-button" onClick={onSigninClick}>Login</button>
            </form>
        </div>
    )
}

export default LoginScreen;