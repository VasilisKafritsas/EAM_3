import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import {Select, Box, FormControl, InputLabel, MenuItem, FormLabel, RadioGroup, FormControlLabel, Radio, ListItemText, Checkbox, TextField} from '@mui/material';
import React from "react";
import { useNavigate } from 'react-router-dom';



export default function AdProfessional() {
    const navigate = useNavigate();
    
    function handleClickBack() {
        navigate('/terms_acceptance_professional');
    }

    const [municipality, setΜunicipality] = React.useState('');
    const [workingHours, setWorkingHours] = React.useState('');
    const [LevelOfExperience, setLevelOfExperience] = React.useState('');
    const [workingDays, setWorkingDays] = React.useState([]);

    const daysOfWeek = [
        'Δευτέρα',
        'Τρίτη',
        'Τετάρτη',
        'Πέμπτη',
        'Παρασκευή',
        'Σάββατο',
        'Κυριακή',
    ];

    const [errors, setErrors] = React.useState({ municipality: false, workingHours: false, LevelOfExperience: false, workingDays: false});

    const handleChangeMunicipality = (event) => {
        setΜunicipality(event.target.value);
        setErrors((prev) => ({ ...prev, municipality: false }));
    };

    const handleChangeWorkingHours = (event) => {
        setWorkingHours(event.target.value);
        setErrors((prev) => ({ ...prev, workingHours: false }));
    };

    const handleChangeLevelOfExperience = (event) => {
        setLevelOfExperience(event.target.value);
        setErrors((prev) => ({ ...prev, LevelOfExperience: false }));
    };

    const handleChangeWorkingDays = (event) => {
        const { value } = event.target;
        setWorkingDays(typeof value === 'string' ? value.split(',') : value);
        setErrors((prev) => ({ ...prev, workingDays: false }));
    };

    function handleClick1() {
        const newErrors = {
            municipality: !municipality,
            workingHours: !workingHours,
            LevelOfExperience: !LevelOfExperience,
            workingDays: workingDays.length === 0,
        };
        setErrors(newErrors);

        if (!newErrors.municipality && !newErrors.workingHours && !newErrors.LevelOfExperience && !newErrors.workingDays) {
            navigate('');
        }

    }

    function handleClick2() {
        const newErrors = {
            municipality: !municipality,
            workingHours: !workingHours,
            LevelOfExperience: !LevelOfExperience,
            workingDays: workingDays.length === 0,
        };
        setErrors(newErrors);

        if (!newErrors.municipality  && !newErrors.LevelOfExperience  && !newErrors.workingDays  && !newErrors.workingHours) {
            navigate('');
        }
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Αγγελία Επαγγελματία</div>

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Δήμος Απασχόλησης *</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε δήμο απασχόλησης</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={municipality}
                                label=""
                                onChange={handleChangeMunicipality}
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.municipality ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.municipality ? 'red' : 'black',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.municipality ? 'red' : '#1976d2',
                                    },
                                }}
                            >
                                <MenuItem value={1}>Αβδήρων</MenuItem>
                                <MenuItem value={2}>Αγίων Αναργύρων</MenuItem>
                                <MenuItem value={3}>Αγρινίου</MenuItem>
                                <MenuItem value={4}>Αθηναίων</MenuItem>
                                <MenuItem value={5}>Αλεξανδρούπολης</MenuItem>
                                <MenuItem value={6}>Αμφιλοχίας</MenuItem>
                                <MenuItem value={7}>Ανατολικής Σάμου</MenuItem>
                                <MenuItem value={8}>Άνδρου</MenuItem>
                                <MenuItem value={9}>Αποκορώνου</MenuItem>
                                <MenuItem value={10}>Αργοστολίου</MenuItem>
                                <MenuItem value={11}>Αρταίων</MenuItem>
                                <MenuItem value={12}>Βέλλου-Βόχας</MenuItem>
                                <MenuItem value={13}>Βοϊου</MenuItem>
                                <MenuItem value={14}>Βόρειας Κέρκυρας</MenuItem>
                                <MenuItem value={15}>Βόρειας Κυνουρίας</MenuItem>
                                <MenuItem value={16}>Γόρτυνας</MenuItem>
                                <MenuItem value={17}>Γρεβενών</MenuItem>
                                <MenuItem value={18}>Δίου – Ολύμπου</MenuItem>
                                <MenuItem value={19}>Ελασσόνας</MenuItem>
                                <MenuItem value={20}>Εμμανουήλ Παππά</MenuItem>
                                <MenuItem value={21}>Εορδαίας</MenuItem>
                                <MenuItem value={22}>Ευρώτα</MenuItem>
                                <MenuItem value={23}>Ζίτσας</MenuItem>
                                <MenuItem value={24}>Ηγουμενίτσας</MenuItem>
                                <MenuItem value={25}>Ικαρίας</MenuItem>
                                <MenuItem value={26}>Ιστιαίας Αιδηψού</MenuItem>
                                <MenuItem value={27}>Καβάλας</MenuItem>
                                <MenuItem value={28}>Καλλιθέας</MenuItem>
                                <MenuItem value={29}>Καρδίτσας</MenuItem>
                                <MenuItem value={30}>Καρπάθου</MenuItem>
                                <MenuItem value={31}>Κέρκυρας</MenuItem>
                                <MenuItem value={32}>Κομοτηνής</MenuItem>
                                <MenuItem value={33}>Κορδελιού-Ευόσμου</MenuItem>
                                <MenuItem value={34}>Κορινθίων</MenuItem>
                                <MenuItem value={35}>Κρωπίας</MenuItem>
                                <MenuItem value={36}>Κω</MenuItem>
                                <MenuItem value={37}>Λεβαδέων</MenuItem>
                                <MenuItem value={38}>Λευκάδος</MenuItem>
                                <MenuItem value={39}>Μανδρας – Ειδυλλίας</MenuItem>
                                <MenuItem value={40}>Μαντουδίου –Λίμνης –Αγίας Άννας</MenuItem>
                                <MenuItem value={41}>Μυκόνου</MenuItem>
                                <MenuItem value={42}>Μυτιλήνης</MenuItem>
                                <MenuItem value={43}>Νάξου και Μικρών Κυκλάδων</MenuItem>
                                <MenuItem value={44}>Ναυπλιέων</MenuItem>
                                <MenuItem value={45}>Νέας Ιωνίας</MenuItem>
                                <MenuItem value={46}>Ορεστιάδας</MenuItem>
                                <MenuItem value={47}>Παλαιού Φαλήρου</MenuItem>
                                <MenuItem value={48}>Παλαμά</MenuItem>
                                <MenuItem value={49}>Περιστερίου</MenuItem>
                                <MenuItem value={50}>Πηνειού</MenuItem>
                                <MenuItem value={51}>Πρέβεζας</MenuItem>
                                <MenuItem value={52}>Πύλου-Νέστορος</MenuItem>
                                <MenuItem value={53}>Πύργου</MenuItem>
                                <MenuItem value={54}>Ρήγα Φεραίου</MenuItem>
                                <MenuItem value={55}>Σάμης</MenuItem>
                                <MenuItem value={56}>Σητείας</MenuItem>
                                <MenuItem value={57}>Σουλίου</MenuItem>
                                <MenuItem value={58}>Σύρου-Ερμούπολης</MenuItem>
                                <MenuItem value={59}>Φαρκαδόνας</MenuItem>
                                <MenuItem value={60}>Φλώρινας</MenuItem>
                                <MenuItem value={61}>Χαλκιδέων</MenuItem>
                                <MenuItem value={62}>Χανίων</MenuItem>
                            </Select>
                            {errors.municipality && (
                                <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε δήμο</div>
                            )}
                        </FormControl>
                    </Box>

                    <FormLabel component="legend" style={{ fontSize: '18px', color: 'black', marginTop: '20px' }}>
                        Ημέρες Διαθεσιμότητας *
                    </FormLabel>
                    <FormControl fullWidth error={errors.workingDays} sx={{ marginTop: '10px', maxWidth: 300 }}>
                        <InputLabel
                            id="days-of-week-label"
                            style={{ color: errors.workingDays ? 'red' : 'black' }}
                        >
                            Επιλέξτε ημέρες διαθεσιμότητας
                        </InputLabel>
                        <Select
                            labelId="days-of-week-label"
                            id="days-of-week-select"
                            multiple
                            value={workingDays}
                            onChange={handleChangeWorkingDays}
                            renderValue={(selected) => selected.join(', ')}
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: errors.workingDays ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: errors.workingDays ? 'red' : 'black',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: errors.workingDays ? 'red' : '#1976d2',
                                },
                            }}
                        >
                            {daysOfWeek.map((day) => (
                                <MenuItem key={day} value={day}>
                                    <Checkbox checked={workingDays.indexOf(day) > -1} />
                                    <ListItemText primary={day} />
                                </MenuItem>
                            ))}
                        </Select>
                        {errors.workingDays && (
                            <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε τουλάχιστον μία ημέρα</div>
                        )}
                    </FormControl>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ώρες Διαθεσιμότητας *</FormLabel>
                    <TextField
                    id="outlined-textarea"
                    placeholder="π.χ.  8π.μ. - 4μ.μ."
                    multiline
                    required
                    style={{marginTop: '5px', width: '300px'}}
                    value={workingHours}
                    onChange={handleChangeWorkingHours}
                    error={errors.workingHours}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: errors.workingHours ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover fieldset': {
                                borderColor: errors.workingHours ? 'red' : 'black',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: errors.workingHours ? 'red' : '#1976d2',
                            },
                        },
                    }}
                    />  <br/>
                    {errors.workingHours && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε ώρες διαθεσιμότητας</div> 
                    )}

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Επίπεδο εμπειρίας *</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε επίπεδο εμπειρίας</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={LevelOfExperience}
                                label=""
                                onChange={handleChangeLevelOfExperience}
                                error={errors.LevelOfExperience}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: errors.LevelOfExperience ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: errors.LevelOfExperience ? 'red' : 'black',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: errors.LevelOfExperience ? 'red' : '#1976d2',
                                        },
                                    },
                                }}
                            >
                                <MenuItem value={1}>Καμία</MenuItem>
                                <MenuItem value={2}>6 μήνες</MenuItem>
                                <MenuItem value={3}>1 χρόνος</MenuItem>
                                <MenuItem value={4}>1,5 χρόνος</MenuItem>
                                <MenuItem value={5}>2 χρόνια</MenuItem>
                                <MenuItem value={6}>2,5 χρόνια</MenuItem>
                                <MenuItem value={7}>3 χρόνια</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    {errors.LevelOfExperience && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε επίπεδο εμπειρίας</div> 
                    )}

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Δυνατότητα Φιλοξενίας στην οικεία μου</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="yes"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="yes" control={<Radio />} label="Ναι" />
                            <FormControlLabel value="no" control={<Radio />} label="Όχι" />
                        </RadioGroup>
                    </FormControl> <br/>

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Υπάρχουν Συνοικούντες;</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="yes"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="yes" control={<Radio />} label="Ναι" />
                            <FormControlLabel value="no" control={<Radio />} label="Όχι" />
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
                        Υποβολή
                    </button>
                </div>
            </div>
        </div>
    )
}