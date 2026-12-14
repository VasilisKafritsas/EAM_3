import './Header.css';
import React, { useEffect, useState } from 'react';
import gov_logo from './gov_logo.png';
import {Select, Box, FormControl, InputLabel, MenuItem} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../config/firebase';

// const useStyles = makeStyles((theme) => {
//     return {
//         button: {
//             minWidth: '140px',
//             height: '20px',
//             marginTop: 'auto',
//             marginBottom: 'auto',
//             marginLeft: '10px',
//             backgroundColor: '#0264ab',
//             borderColor: '#0264ab',
//             borderRadius: '8px',
//         },
//     }
// })

// const CustomMenu = styled(Menu)(({ theme }) => ({
//     "& .MuiPaper-root": {
//       backgroundColor: "lightgray",
//       border: "1px solid blue",
//     },
// }));

export default function Header() { // this is a test
    // const classes = useStyles();

    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authReady, setAuthReady] = useState(false);
    const [authError, setAuthError] = useState('');

    useEffect(() => {
        return onAuthStateChanged(FIREBASE_AUTH, (user) => {
            setIsAuthenticated(Boolean(user));
            setAuthReady(true);
        });
    }, []);

    function handleClickLogin() {
        navigate('/login');
    }

    async function handleClickLogout() {
        setAuthError('');
        try {
            await signOut(FIREBASE_AUTH);
            navigate('/');
        } catch (error) {
            setAuthError(error.message);
        }
    }
    function handleClickProfileGuardian() {
        navigate('/profile_guardian');
    }
    function handleClickProfileProfessional() {
        navigate('/profile_professional');
    }
    function handleClickGuardianSpecifications() {
        navigate('/guardian_specifications');
    }
    function handleClickProfessionalSpecifications() {
        navigate('/professional_specifications');
    }
    function handleClickFAQGuardian() {
        navigate('/faq_guardian');
    }
    function handleClickFAQProfessional() {
        navigate('/faq_professional');
    }
    function handleClickContact() {
        navigate('/contact');
    }
    function handleClickAnnouncements() {
        navigate('/announcements');
    }
    function handleClickGuardianInstructions() {
        navigate('/guardian_instructions');
    }
    function handleClickProfessionalInstructions() {
        navigate('/professional_instructions');
    }
    function handleClickBasicInfoProfessional() {
        navigate('/basic_info_professional');
    }
    function handleClickBasicInfoGuardian() {
        navigate('/basic_info_guardian');
    }

    return (
        <div>
        <div className="header">
            <a href='/'><img src={gov_logo} alt="logo" style={{marginLeft: '20px', maxHeight: '80px'}}/></a>
            <a href='/' style={{color: 'white', marginTop: '25px', marginLeft: '10px', marginRight: 'auto', fontSize: '30px', textDecoration: 'none'}}>Υπηρεσία Φροντίδας Βρεφών και Νηπίων</a>
            <Box className="selectmenu">
                <FormControl fullWidth>
                    <InputLabel id="dropdown" style={{color: 'white'}}>Κηδεμόνες</InputLabel>
                    <Select
                    labelId="dropdown"
                    id="dropdown"
                    label="Age"
                    sx={{color: 'white',
                        "& .MuiSelect-icon": {
                            color: "white", // Change arrow color
                     },}}
                    >
                    <MenuItem value={1} onClick={handleClickProfileGuardian}>Προφίλ</MenuItem>
                    <MenuItem value={2} onClick={handleClickFAQGuardian}>Συχνές Ερωτήσεις</MenuItem>
                    <MenuItem value={3} onClick={handleClickGuardianSpecifications}>Προδιαγραφές</MenuItem>
                    <MenuItem value={4} onClick={handleClickGuardianInstructions}>Οδηγίες</MenuItem>
                    <MenuItem value={5} onClick={handleClickBasicInfoGuardian}>Αίτηση</MenuItem>
                    </Select>
             </FormControl>
            </Box>
            <Box className="selectmenu">
                <FormControl fullWidth>
                    <InputLabel id="dropdown" style={{color: 'white'}}>Νταντάδες</InputLabel>
                    <Select
                    labelId="dropdown"
                    id="dropdown"
                    label="Age"
                    sx={{color: 'white',
                        "& .MuiSelect-icon": {
                            color: "white", // Change arrow color
                     },}}
                    >
                    <MenuItem value={1} onClick={handleClickProfileProfessional}>Προφίλ</MenuItem>
                    <MenuItem value={2} onClick={handleClickFAQProfessional}>Συχνές Ερωτήσεις</MenuItem>
                    <MenuItem value={3} onClick={handleClickProfessionalSpecifications}>Προδιαγραφές</MenuItem>
                    <MenuItem value={4} onClick={handleClickProfessionalInstructions}>Οδηγίες</MenuItem>
                    <MenuItem value={5} onClick={handleClickBasicInfoProfessional}>Αίτηση</MenuItem>
                    </Select>
             </FormControl>
            </Box>
            <button className="headerbutton" onClick={handleClickAnnouncements}>
                Ανακοινώσεις
            </button>
            <button className="headerbutton" onClick={handleClickContact}>
                Επικοινωνία
            </button>
            {authReady && (
                <button
                    className="headerbuttonwithbackground"
                    onClick={isAuthenticated ? handleClickLogout : handleClickLogin}
                >
                    {isAuthenticated ? 'Αποσύνδεση' : 'Σύνδεση'}
                </button>
            )}
        </div>
        {authError && <div role="alert">{authError}</div>}
        <div style={{backgroundColor: '#0264ab', height: '10px'}}> </div> {/* bottom part*/}
        </div>
    )
}