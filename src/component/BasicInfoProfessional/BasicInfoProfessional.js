import BlueBox from "../../BlueBox";
import Header from "../Header/Header"
import { useNavigate } from 'react-router-dom';
import {FormLabel, TextField, FormControl, FormControlLabel, RadioGroup, Radio, Box, InputLabel, Select, MenuItem} from '@mui/material';
import React from "react";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';


export default function BasicInfoProfessional() {
    const navigate = useNavigate();
            
    function handleClickBack() {
        navigate('/professional_specifications');
    }

    function handleClick() {
        navigate('/other_info_professional');
    }

    const [DOY, setDOY] = React.useState('');
    const [FamilyStatus, setFamilyStatus] = React.useState('');

    const handleChangeDOY = (event) => {
        setDOY(event.target.value);
    };

    const handleChangeFamilyStatus = (event) => {
        setFamilyStatus(event.target.value);
    };

    return (
        <div>
            <Header/>

            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold', textDecoration: 'underline'}}>Συμπλήρωση Βασικών Στοιχείων</div>

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Προσωπικά Στοιχεία</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Όνομα *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Μαρία"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Επώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Παπαδοπούλου"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πατρώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Νικόλαος"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Μητρώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Ελένη"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ημερομηνία Γέννησης</FormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                            <DatePicker format="DD/MM/YYYY"/>
                        </DemoContainer>
                    </LocalizationProvider>
                        <DemoContainer components={['DatePicker']}>
                            <DatePicker format="DD/MM/YYYY"/>
                        </DemoContainer>

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Φύλο</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="male"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="male" control={<Radio />} label="Άνδρας" />
                            <FormControlLabel value="female" control={<Radio />} label="Γυναίκα" />
                            <FormControlLabel value="other" control={<Radio />} label="Άλλο" />
                        </RadioGroup>
                    </FormControl> <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>ΑΦΜ *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  123456789"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>ΑΜΚΑ *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  12345678901"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός Δελτίου Ταυτότητας/Διαβατηρίου *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  ΑΒ123456"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>ΔΟΥ</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={DOY}
                                label=""
                                onChange={handleChangeDOY}
                            >
                                <MenuItem value={10}>Αβδήρων</MenuItem>
                                <MenuItem value={20}>Αλεξανδρούπολης</MenuItem>
                                <MenuItem value={30}>Καβάλας</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Οικογενειακή Κατάσταση</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={FamilyStatus}
                                label=""
                                onChange={handleChangeFamilyStatus}
                            >
                                <MenuItem value={10}>Αβδήρων</MenuItem>
                                <MenuItem value={20}>Αλεξανδρούπολης</MenuItem>
                                <MenuItem value={30}>Καβάλας</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Είστε Γονέας;</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="yes"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="yes" control={<Radio />} label="Ναι" />
                            <FormControlLabel value="no" control={<Radio />} label="Όχι" />
                        </RadioGroup>
                    </FormControl> <br/>

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Στοιχεία Επικοινωνίας</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Εικόνα</FormLabel>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πόλη *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Αθήνα"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Οδός *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Ερμού"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  25"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ταχυδρομικός Κώδικας *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  12345"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός σταθερού τηλεφώνου</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  2101234567"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός κινητού τηλεφώνου *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  6912345678"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Email *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  example@gmail.com"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Περιγραφή *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="Περιγράψτε τον εαυτό σας..."
                        required
                        multiline
                        rows={5}
                        style={{marginTop: '5px', width: '400px'}}
                    />  <br/>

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
                            marginTop: '20px'}}
                        onClick={handleClickBack}
                    >
                        Πίσω
                    </button>

                    <button className="SearchProfessionalButton">
                        Προεπισκόπηση
                    </button>
                    <button className="SearchProfessionalButton" onClick={handleClick} style={{marginBottom: '30px'}}>
                        Επόμενο
                    </button>
            </div>
        </div>
    </div>
    )
}