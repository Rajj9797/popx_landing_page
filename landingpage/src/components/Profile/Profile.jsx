import React from "react";
import './Profile.css';
import Camera from '../../Assets/LogoCamera.png'

function Profile({ userData }) {
    return (
        <div className="profile-main-container">
            <div className="profile-text-container">
                <p className="head-text">Account Settings</p>
            </div>
            <div className="info-div">
                <div className="img-div">
                    <img src={Camera} alt="camera" className="camera-img"/>
                </div>
                <div>
                    <h3>Marry Doe</h3>
                    <h5>Marry@Gmail.com</h5>
                </div>
            </div>
            <div className="para-div">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias tenetur consequatur mollitia ut illum voluptatum in iusto! Repellendus velit repellat unde quam, eius sed! Ea id tenetur ullam at quam?</p>
            </div>

            <div className="top-end-line"></div>

            <div className="bottom-end-line"></div>
            

        </div>
    )
}

export default Profile;
