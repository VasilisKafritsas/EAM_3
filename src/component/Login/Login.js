import './Login.css';
import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom'; // React Router for navigation
import { FIREBASE_AUTH } from '../../config/firebase';
import Header from '../Header/Header';
import { CircularProgress, TextField } from '@mui/material';
import Box from '../../BlueBox';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    function handleClickCancel() {
        navigate('/');
    }

    // Handles the login functionality of the user
    async function handleLogin(e) {
        e.preventDefault(); // Prevent default form submission
        setLoading(true); // Indicate login is in progress
        setError(''); // Clear previous error

        try {
            const userCredential = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
            console.log("User logged in:", userCredential.user);
            navigate('/profile_guardian'); // Navigate to the courses page after successful login
        } catch (error) {
            setError(error.message); // Display the error message
        } finally {
            setLoading(false); // Reset the loading state
        }
    }
  
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, (currentUser) => {
            if (currentUser) {
                navigate('/profile_guardian'); // Navigate to /courses if already logged in
            }
        });

        return () => unsubscribe(); // Cleanup subscription
    }, [navigate]);


    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div className="login">
                    <form onSubmit={handleLogin} className="login-container">
                        <h2>Εισάγετε τους κωδικούς Taxisnet</h2>
                        {error && <p className="error-message">{error}</p>} {/* Display error message */}
                        {/* <a href="/register">Create new user</a> */}
                        <TextField id="outlined-basic"
                        label="Χρήστης"
                        variant="outlined"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        color='black'
                        sx={{ '& > :not(style)': { width: 'fit-content', marginTop: '10px' } }}
                        />
                        <TextField id="password"
                        label="Κωδικός"
                        variant="outlined"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        color='black'
                        sx={{ '& > :not(style)': { width: 'fit-content', marginTop: '20px' } }}
                        />
                        <div style={{display: 'flex', flexDirection: 'row', gap: '30px'}}>
                            <button type="button" className='buttonCancel' onClick={handleClickCancel}>
                                {'Ακύρωση'}
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                aria-busy={loading}
                                aria-label={loading ? 'Γίνεται σύνδεση' : undefined}
                                className='buttonLogin'
                            >
                                {loading
                                    ? <CircularProgress size={24} color="inherit" aria-hidden="true" />
                                    : 'Σύνδεση'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
