import React, { useState } from "react";
import './SignupScreen.css';

function SignupScreen({ onSubmitClick }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        company: '',
        isAgency: ''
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
        onSubmitClick();
    };

    return (
        <div className="signup-main-container">
            <h1 className="signup-head">Create your PopX account</h1>
            
            <form onSubmit={handleSubmit}>
                <div className="coolinput">
                    <label className="text" htmlFor="name">Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        className="input" 
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="coolinput">
                    <label className="text" htmlFor="phone">Phone number</label>
                    <input 
                        type="tel" 
                        id="phone" 
                        className="input" 
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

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

                <div className="coolinput">
                    <label className="text" htmlFor="company">Company Name</label>
                    <input 
                        type="text" 
                        id="company" 
                        className="input" 
                        placeholder="Enter company name"
                        value={formData.company}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="coolinput">
                    <label className="text">Are you an Agency?</label>
                    <div className="radio-group">
                        <div className="radio-options">
                            <input 
                                type="radio" 
                                id="agency-yes" 
                                name="isAgency"
                                value="yes"
                                checked={formData.isAgency === 'yes'}
                                onChange={handleChange}
                            />
                            <label htmlFor="agency-yes">Yes</label>
                        </div>
                        <div className="radio-options">
                            <input 
                                type="radio" 
                                id="agency-no" 
                                name="isAgency"
                                value="no"
                                checked={formData.isAgency === 'no'}
                                onChange={handleChange}
                            />
                            <label htmlFor="agency-no">No</label>
                        </div>
                    </div>
                </div>

                <button type="submit" className="submit-button" onClick={onSubmitClick}>Create Account</button>
            </form>
        </div>
    )
}

export default SignupScreen;