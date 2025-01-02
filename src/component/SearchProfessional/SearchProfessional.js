import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import {Select, Box, FormControl, InputLabel, MenuItem, FormLabel, RadioGroup, FormControlLabel, Radio, FormGroup, Checkbox} from '@mui/material';
import React from "react";
import { useNavigate } from 'react-router-dom';

export default function SearchProfessional () {
    const navigate = useNavigate();
    
    function handleClickBack() {
        navigate('/guardian_specifications');
    }

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Αναζήτηση Επαγγελματία</div>

                    <Box sx={{ minWidth: 100 }} style={{marginTop: '20px'}}>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Δήμος Απασχόλησης</InputLabel>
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
                            defaultValue="female"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="female" control={<Radio />} label="Πλήρης" />
                            <FormControlLabel value="male" control={<Radio />} label="Μερική" />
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
                </div>
            </div>
        </div>
    )
}