import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Header/Header';
import BlueBox from "../../BlueBox";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import image from './image.png';
import { signOut } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../config/firebase';

export default function ProfileProfessional() {
    // const [image, setImage] = useState(null);

    // const handleImageUpload = (event) => {
    //     const file = event.target.files[0];
    //     if (file) {
    //         const imageUrl = URL.createObjectURL(file);
    //         setImage(imageUrl);
    //     }
    // };

    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/');
    }

    function handleClickContracts() {
        navigate('/contracts');
    }

    function handleClickPayments() {
        navigate('/payments');
    }

    function handleClickChats() {
        navigate('/chats');
    }

    function handleClickReviews() {
        navigate('/reviews');
    }

    const handleLogout = async () => {
            try {
                await signOut(FIREBASE_AUTH);
                navigate('/');
            } catch (error) {
                console.error('Error logging out:', error);
            }
        };
    // const [email, setEmail] = useState(null);
    // const [userId, setUserId] = useState(null); // Store the user ID
    // const [loading, setLoading] = useState(true);
    // const navigate = useNavigate();

    // const [amka, setAmka] = useState('');
    // const [firstName, setFirstName] = useState('');
    // const [age, setAge] = useState('');
    // const [formMessage, setFormMessage] = useState('');
    // const [userData, setUserData] = useState([]); // State for fetched user data

    // useEffect(() => {
    //     const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, (user) => {
    //         if (user) {
    //             setEmail(user.email);
    //             setUserId(user.uid); // Store the user's UID
    //         } else {
    //             setEmail(null);
    //             setUserId(null);
    //         }
    //         setLoading(false);
    //     });

    //     return () => unsubscribe();
    // }, []);

    // useEffect(() => {
    //     if (userId) {
    //         fetchUserData(); // Fetch user data only after the user_id is available
    //     }
    // }, [userId]);

    // const handleLogout = async () => {
    //     try {
    //         await signOut(FIREBASE_AUTH);
    //         navigate('/');
    //     } catch (error) {
    //         console.error('Error logging out:', error);
    //     }
    // };

    // const handleFormSubmit = async (e) => {
    //     e.preventDefault();
    //     setFormMessage('');
        
    //     try {
    //         const payload = {
    //             amka: amka,
    //             firstName: firstName,
    //             age: parseInt(age),
    //             userId: userId, // Add the user's UID
    //             createdAt: new Date(),
    //         }
            
    //         await addDoc(collection(FIREBASE_DB, 'user'), payload);

    //         setFormMessage('Data submitted successfully!');
    //         setAmka('');
    //         setFirstName('');
    //         setAge('');
    //         fetchUserData(); // Refresh user data after submission
    //     } catch (error) {
    //         console.error('Error adding document:', error);
    //         setFormMessage('Error submitting data. Please try again.');
    //     }
    // };

    // const fetchUserData = async () => {
    //     try {
    //         const q = query(collection(FIREBASE_DB, 'user'), where('userId', '==', userId)); // Query only data matching the user's UID
    //         const querySnapshot = await getDocs(q);
    //         const users = querySnapshot.docs.map((doc) => ({
    //             id: doc.id,
    //             ...doc.data(),
    //         }));
    //         setUserData(users);
    //     } catch (error) {
    //         console.error('Error fetching user data:', error);
    //     }
    // };

    // if (loading) {
    //     return <div>Loading...</div>;
    // }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>

                <div style={{display: 'flex', flexDirection: 'column'}}>
                    {/* <label htmlFor="imageInput">
                        <button
                            style={{
                                padding: '10px 20px',
                                fontSize: '16px',
                                cursor: 'pointer',
                                backgroundColor: '#007BFF',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '5px',
                            }}
                        >
                            Upload Image
                        </button>
                    </label> */}
                    <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>Προφίλ</div>
                    
                    <div style={{display: 'flex', flexDirection: 'row'}}>
                        <div>
                            <div style={{border: '1px solid black', width: '350px', height: 'auto', borderRadius: '10px', marginLeft: '40px', textAlign: 'center', marginTop: '20px', padding: '20px'}}>

                                <AccountCircleIcon style={{fontSize: '70px', marginTop: '20px'}}/>

                                <div style={{fontSize: '24px', fontWeight: 'bold', marginTop: '10px', textDecoration: 'underline'}}>Προσωπικά Στοιχεία</div>
                                <div style={{fontSize: '18px', marginTop: '10px'}}>113202402</div>
                                <div style={{fontSize: '18px'}}>Κορίνα Σταθοπούλου</div>
                                <div style={{fontSize: '18px'}}>22/11/2002</div>
                                <div style={{fontSize: '18px'}}>ΕΑ483205</div>
                                <div style={{fontSize: '18px'}}>Ανύπαντρη, 0 παιδιά</div>

                                <div style={{fontSize: '24px', fontWeight: 'bold', marginTop: '20px', textDecoration: 'underline'}}>Στοιχεία Επικοινωνίας</div>
                                <div style={{fontSize: '18px', marginTop: '10px'}}>Στρατηγού Μακρυγιάννη 4</div>
                                <div style={{fontSize: '18px'}}>Δήμος Αγίου Δημητρίου</div>
                                <div style={{fontSize: '18px'}}>ΔΟΥ Αγίου Δημητρίου</div>
                                <div style={{fontSize: '18px'}}>Αθήνα, 17342</div>
                                <div style={{fontSize: '18px'}}>6937896442 - 2109960000</div>
                                <div style={{fontSize: '18px'}}>korstath@yahoo.gr</div>

                                <div style={{fontSize: '24px', fontWeight: 'bold', marginTop: '20px', textDecoration: 'underline'}}>Περιγραφή</div>
                                <div style={{fontSize: '18px', marginTop: '10px'}}>Μου αρέσει να δουλέυω με παιδιά, γι' αυτό και διάλεξα το τμήμα Παιδαγωγικών. Λατρεύω τη μουσική και την μαγειρική. Γνωρίζω πρώτες βοήθειες και ξέρω να οδηγώ. Μιλάω άπταιστα Αγγλικά και γνωρίζω βασικά Γαλλικά.</div>
                            </div>

                            <button className="SearchProfessionalButton" style={{marginLeft: '40px', marginTop: '20px'}}>Επεξεργασία Προφίλ</button>
                        </div>
                        {/* {image && (
                            <div style={{ marginTop: '20px' }}>
                                <img
                                    src={image}
                                    alt="Uploaded"
                                    style={{
                                        width: '300px',
                                        height: '300px',
                                        border: '1px solid #ccc',
                                        borderRadius: '10px',
                                        marginLeft: '20px',
                                    }}
                                />
                            </div>
                        )}
                        <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        /> */}
                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                            <img src={image} alt="alt" style={{width: '350px', height: '400px', border: '1px solid black', borderRadius: '10px', marginLeft: '20px', marginTop: '20px'}}/>
                            <button className="SearchProfessionalButton" style={{marginTop: '20px'}}>Αλλαγή Εικόνας</button>
                        </div>
                    </div>

                    <button
                        className="backbutton"
                        style={{
                            width: '200px',
                            height: '50px',
                            borderRadius: '8px',
                            color: 'white',
                            fontSize: '20px',
                            boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)',
                            cursor: 'pointer',
                            marginTop: '40px',
                            marginLeft: '40px',
                            marginBottom: '30px',}}
                        onClick={handleClickBack}
                    >
                        Πίσω
                    </button>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '20px', marginTop: '70px'}}>
                    <button
                            className="profilebutton"
                            onClick={handleClickChats}
                        >
                            Συνομιλίες
                    </button>
                    <button
                            className="profilebutton"
                            onClick={handleClickPayments}
                        >
                            Πληρωμές
                    </button>
                    <button
                            className="profilebutton"
                            onClick={handleClickContracts}
                        >
                            Συμφωνητικά
                    </button>
                    <button
                            className="profilebutton"
                        >
                            Αγγελίες
                    </button>
                    <button
                            className="profilebutton"
                            onClick={handleClickReviews}
                        >
                            Αξιολογήσεις
                    </button>
                </div>           

                <button
                    className="backbutton"
                    style={{
                        width: '200px',
                        height: '50px',
                        borderRadius: '8px',
                        color: 'white',
                        fontSize: '20px',
                        boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)',
                        cursor: 'pointer',
                        marginTop: '20px',
                        marginLeft: 'auto',
                        marginRight: '20px',}}
                    onClick={handleLogout}
                >
                    Αποσύνδεση
                </button>
                {/* {email ? <p>Your email: {email}</p> : <p>No user logged in</p>}
                <button onClick={handleLogout}>Logout</button>
                <h2>Submit User Data</h2>
                <form onSubmit={handleFormSubmit} className="data-form">
                    <div className="form-row">
                        <label>AMKA:</label>
                        <input
                            type="number"
                            value={amka}
                            onChange={(e) => setAmka(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-row">
                        <label>First Name:</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-row">
                        <label>Age:</label>
                        <input
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Submit</button>
                    {formMessage && <p>{formMessage}</p>}
                </form>
                <h2>User Data</h2>
                {userData.length > 0 ? (
                    <table>
                        <thead>
                            <tr>
                                <th>AMKA</th>
                                <th>First Name</th>
                                <th>Age</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userData.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.amka}</td>
                                    <td>{user.firstName}</td>
                                    <td>{user.age}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No user data found</p>
                )} */}
            </div>
        </div>
    );
}
