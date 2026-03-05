import React from 'react';
import './Welcome.css';

const Welcome = () => {

    // get username from localstorage
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        // clear the storage and go back to login
        localStorage.removeItem('username');
        window.location.href = '/';
    }

    return (
        <div className="welcome-container">
            <div className="welcome-box">
                <h1>Welcome, {username}!</h1>
                <p>You have successfully logged in.</p>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Welcome;