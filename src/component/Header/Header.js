import './Header.css';
import gov_logo from './gov_logo.png';
import {Select, Box, FormControl, InputLabel, MenuItem} from '@mui/material';
import { useNavigate } from 'react-router-dom';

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

    function handleClick() {
        navigate('/login');
    }

    return (
        <div>
        <div className="header">
            <a href='/'><img src={gov_logo} alt="logo" style={{marginLeft: '20px'}}/></a>
            <div style={{color: 'white', marginTop: '25px', marginLeft: '10px', marginRight: 'auto', fontSize: '30px'}}>
                Υπηρεσία Φροντίδας Βρεφών και Νηπίων
            </div>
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
                    <MenuItem value={10}>Προφίλ</MenuItem>
                    <MenuItem value={20}>Συχνές Ερωτήσεις</MenuItem>
                    <MenuItem value={30}>Προδιαγραφές</MenuItem>
                    <MenuItem value={40}>Οδηγίες</MenuItem>
                    <MenuItem value={50}>Αίτηση</MenuItem>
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
                    <MenuItem value={10}>Προφίλ</MenuItem>
                    <MenuItem value={20}>Συχνές Ερωτήσεις</MenuItem>
                    <MenuItem value={30}>Προδιαγραφές</MenuItem>
                    <MenuItem value={40}>Οδηγίες</MenuItem>
                    <MenuItem value={50}>Αίτηση</MenuItem>
                    </Select>
             </FormControl>
            </Box>
            <button className="headerbutton">
                Ανακοινώσεις
            </button>
            <button className="headerbutton">
                Επικοινωνία
            </button>
            <button className="headerbuttonwithbackground" onClick={handleClick}>
                Σύνδεση
            </button>
        </div>
        <div style={{backgroundColor: '#0264ab', height: '10px'}}> </div> {/* bottom part*/}
        </div>
    )
}