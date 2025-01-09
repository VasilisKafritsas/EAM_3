import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import {Select, Box, FormControl, InputLabel, MenuItem, FormLabel, RadioGroup, FormControlLabel, Radio, FormGroup, Checkbox, TextField} from '@mui/material';
import React from "react";
import { useNavigate } from 'react-router-dom';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export default function SearchProfessional() {
    const navigate = useNavigate();
    
    function handleClickBack() {
        navigate('/guardian_specifications');
    }

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    function handleClick1() {
        navigate('/search_professional_preview');
    }

    function handleClick2() {
        navigate('/search_results');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Αναζήτηση Επαγγελματία</div>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Δήμος Απασχόλησης</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε δήμο απασχόλησης</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label=""
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>Αβδήρων</MenuItem>
                                <MenuItem value={20}>Αλεξανδρούπολης</MenuItem>
                                <MenuItem value={30}>Καβάλας</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Χρόνος Απασχόλησης</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="fulltime"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="fulltime" control={<Radio />} label="Πλήρης" />
                            <FormControlLabel value="parttime" control={<Radio />} label="Μερική" />
                        </RadioGroup>
                    </FormControl> <br/>

                    <FormControl component="fieldset" style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Ημέρες Απασχόλησης</FormLabel>
                        <FormGroup aria-label="position" row style={{width: '100px'}}>
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Δευτέρα"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Τρίτη"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Τετάρτη"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Πέμπτη"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Παρασκευή"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Σάββατο"
                            labelPlacement="end"
                            />
                            <FormControlLabel
                            value="end"
                            control={<Checkbox />}
                            label="Κυριακή"
                            labelPlacement="end"
                            />
                        </FormGroup>
                    </FormControl> <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ώρες Απασχόλησης</FormLabel>
                    <TextField
                    id="outlined-textarea"
                    placeholder="π.χ.  8π.μ. - 4μ.μ."
                    multiline
                    style={{marginTop: '5px', width: '300px'}}
                    />  <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ημερομηνία Έναρξης</FormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                                <DatePicker format="DD/MM/YYYY"/>
                        </DemoContainer>
                    </LocalizationProvider>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Διάστημα Απασχόλησης</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε διάστημα απασχόλησης</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label=""
                                onChange={handleChange}
                            >
                                <MenuItem value={1}>1 μήνα</MenuItem>
                                <MenuItem value={2}>2 μήνες</MenuItem>
                                <MenuItem value={3}>3 μήνες</MenuItem>
                                <MenuItem value={4}>4 μήνες</MenuItem>
                                <MenuItem value={5}>5 μήνες</MenuItem>
                                <MenuItem value={6}>6 μήνες</MenuItem>
                                <MenuItem value={7}>7 μήνες</MenuItem>
                                <MenuItem value={8}>8 μήνες</MenuItem>
                                <MenuItem value={9}>9 μήνες</MenuItem>
                                <MenuItem value={10}>10 μήνες</MenuItem>
                                <MenuItem value={11}>11 μήνες</MenuItem>
                                <MenuItem value={12}>1 χρόνο </MenuItem>
                                <MenuItem value={24}>2 χρόνια </MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Ηλικία Παιδιού</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε ηλικία παιδιού</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label=""
                                onChange={handleChange}
                            >
                                <MenuItem value={1}>1 μήνα</MenuItem>
                                <MenuItem value={2}>2 μηνών</MenuItem>
                                <MenuItem value={3}>3 μηνών</MenuItem>
                                <MenuItem value={4}>4 μηνών</MenuItem>
                                <MenuItem value={5}>5 μηνών</MenuItem>
                                <MenuItem value={6}>6 μηνών</MenuItem>
                                <MenuItem value={7}>7 μηνών</MenuItem>
                                <MenuItem value={8}>8 μηνών</MenuItem>
                                <MenuItem value={9}>9 μηνών</MenuItem>
                                <MenuItem value={10}>10 μηνών</MenuItem>
                                <MenuItem value={11}>11 μηνών</MenuItem>
                                <MenuItem value={12}>1 έτους </MenuItem>
                                <MenuItem value={13}>13 μηνών</MenuItem>
                                <MenuItem value={14}>14 μηνών</MenuItem>
                                <MenuItem value={15}>15 μηνών</MenuItem>
                                <MenuItem value={16}>16 μηνών</MenuItem>
                                <MenuItem value={17}>17 μηνών</MenuItem>
                                <MenuItem value={18}>18 μηνών</MenuItem>
                                <MenuItem value={19}>19 μηνών</MenuItem>
                                <MenuItem value={20}>20 μηνών</MenuItem>
                                <MenuItem value={21}>21 μηνών</MenuItem>
                                <MenuItem value={22}>22 μηνών</MenuItem>
                                <MenuItem value={23}>23 μηνών</MenuItem>
                                <MenuItem value={24}>2 ετών</MenuItem>
                                <MenuItem value={25}>25 μηνών</MenuItem>
                                <MenuItem value={26}>26 μηνών</MenuItem>
                                <MenuItem value={27}>27 μηνών</MenuItem>
                                <MenuItem value={28}>28 μηνών</MenuItem>
                                <MenuItem value={29}>29 μηνών</MenuItem>
                                <MenuItem value={30}>2,5 ετών</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ηλικία Νταντάς</FormLabel>
                    <TextField
                    id="outlined-textarea"
                    placeholder="π.χ.  22"
                    multiline
                    style={{marginTop: '5px', width: '300px'}}
                    />

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Επίπεδο Σπουδών</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε επίπεδο σπουδών</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label=""
                                onChange={handleChange}
                            >
                                <MenuItem value={1}>Δευτεροβάθμια Επαγγελματική Εκπαίδευση</MenuItem>
                                <MenuItem value={2}>Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                <MenuItem value={3}>Ανώτατη Εκπαίδευση</MenuItem>
                                <MenuItem value={4}>Μεταδευτεροβάθμια Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                <MenuItem value={3}>Διαδικτυακή Εκπαίδευση</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Επίπεδο εμπειρίας</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε επίπεδο εμπειρίας</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label=""
                                onChange={handleChange}
                            >
                                <MenuItem value={1}>1 μήνα</MenuItem>
                                <MenuItem value={2}>2 μήνες</MenuItem>
                                <MenuItem value={3}>3 μήνες</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Φύλο Επαγγελματία</FormLabel>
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
                            marginBottom: '30px',}}
                        onClick={handleClickBack}
                    >
                        Πίσω
                    </button>

                    <button className="SearchProfessionalButton" onClick={handleClick1}>
                        Προεπισκόπηση
                    </button>

                    <button className="SearchProfessionalButton" onClick={handleClick2}>
                        Αναζήτηση
                    </button>
                </div>
            </div>
        </div>
    )
}