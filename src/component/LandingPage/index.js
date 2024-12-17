import './index.css';
// import React, { useEffect, useState } from 'react';
import image from './image.png';

export default function LandingPage() {
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    // const [loading, setLoading] = useState(false);
    // const [error, setError] = useState('');

    // const navigate = useNavigate();

    // // Handles the login functionality of the user
    // async function handleLogin(e) {
    //     e.preventDefault(); // Prevent default form submission
    //     setLoading(true); // Indicate login is in progress
    //     setError(''); // Clear previous error

    //     try {
    //         const userCredential = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
    //         console.log("User logged in:", userCredential.user);
    //         navigate('/profile'); // Navigate to the courses page after successful login
    //     } catch (error) {
    //         setError(error.message); // Display the error message
    //     } finally {
    //         setLoading(false); // Reset the loading state
    //     }
    // }
  
    // useEffect(() => {
    //     const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, (currentUser) => {
    //         if (currentUser) {
    //             navigate('/profile'); // Navigate to /courses if already logged in
    //         }
    //     });

    //     return () => unsubscribe(); // Cleanup subscription
    // }, [navigate, FIREBASE_AUTH]);


    return (  //
        <div className="landingpage">
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <div className="textgroup">
                    <div className="bigtext"> Δράση "Νταντάδες της γειτονιάς" </div>
                    <div className="smalltext"> Υπηρεσία κατ' οίκον φροντίδας βρεφών και νηπίων από 2 <br></br> μηνών έως 2,5 ετών </div>
                    <div style={{display: 'flex', flexDirection: 'row', marginLeft: '120px'}}>
                        <button className="button">
                            Γίνε Νταντά
                        </button>
                        <button className="button" style={{marginLeft: '40px'}}>
                            Βρες Νταντά
                        </button>
                    </div>
                </div>
                <img src={image} alt="logo" className="image"/>
            </div>
        </div>
    );
}
