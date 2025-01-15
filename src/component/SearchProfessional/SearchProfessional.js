import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import {Select, Box, FormControl, InputLabel, MenuItem, FormLabel, RadioGroup, FormControlLabel, Radio, ListItemText, Checkbox, TextField} from '@mui/material';
import React from "react";
import { useNavigate } from 'react-router-dom';
/*import { DemoContainer } from '@mui/x-date-pickers/internals/demo';*/
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';


export default function SearchProfessional() {
    const navigate = useNavigate();
    
    function handleClickBack() {
        navigate('/guardian_specifications');
    }

    const [municipality, setΜunicipality] = React.useState('');
    const [workingHours, setWorkingHours] = React.useState('');
    const [EmploymentPeriod, setEmploymentPeriod] = React.useState('');
    const [ChildAge, setChildAge] = React.useState('');
    const [NannyAge, setNannyAge] = React.useState('');
    const [LevelOfStudy, setLevelOfStudy] = React.useState('');
    const [LevelOfExperience, setLevelOfExperience] = React.useState('');
    // const [StartDate, setStartDate] = React.useState('');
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

    const [errors, setErrors] = React.useState({ municipality: false, workingHours: false, EmploymentPeriod: false, ChildAge: false, NannyAge: false, LevelOfStudy: false, LevelOfExperience: false, StartDate: false });

    const handleChangeMunicipality = (event) => {
        setΜunicipality(event.target.value);
        setErrors((prev) => ({ ...prev, municipality: false }));
    };

    const handleChangeWorkingHours = (event) => {
        setWorkingHours(event.target.value);
        setErrors((prev) => ({ ...prev, workingHours: false }));
    };

    const handleChangeEmploymentPeriod = (event) => {
        setEmploymentPeriod(event.target.value);
        setErrors((prev) => ({ ...prev, EmploymentPeriod: false }));
    };

    const handleChangeChildAge = (event) => {
        setChildAge(event.target.value);
        setErrors((prev) => ({ ...prev, ChildAge: false }));
    };

    const handleChangeNannyAge = (event) => {
        setNannyAge(event.target.value);
        setErrors((prev) => ({ ...prev, NannyAge: false }));
    };

    const handleChangeLevelOfStudy = (event) => {
        setLevelOfStudy(event.target.value);
        setErrors((prev) => ({ ...prev, LevelOfStudy: false }));
    };

    const handleChangeLevelOfExperience = (event) => {
        setLevelOfExperience(event.target.value);
        setErrors((prev) => ({ ...prev, LevelOfExperience: false }));
    };

    // const handleChangeStartDate = (event) => {
    //     setStartDate(event.target.value);
    //     setErrors((prev) => ({ ...prev, StartDate: false }));
    // };

    const handleChangeWorkingDays = (event) => {
        const { value } = event.target;
        setWorkingDays(typeof value === 'string' ? value.split(',') : value);
        setErrors((prev) => ({ ...prev, workingDays: false }));
    };

    function handleClick1() {
        const newErrors = {
            municipality: !municipality,
            workingHours: !workingHours,
            EmploymentPeriod: !EmploymentPeriod,
            ChildAge: !ChildAge,
            NannyAge: !NannyAge,
            LevelOfStudy: !LevelOfStudy,
            LevelOfExperience: !LevelOfExperience,
            // StartDate: !StartDate,
            workingDays: workingDays.length === 0,
        };
        setErrors(newErrors);

        if (!newErrors.municipality && !newErrors.workingHours && !newErrors.EmploymentPeriod && !newErrors.ChildAge && !newErrors.NannyAge &&  !newErrors.LevelOfStudy && !newErrors.LevelOfExperience && !newErrors.StartDate && !newErrors.workingDays) {
            navigate('/search_professional_preview');
        }

    }

    function handleClick2() {
        const newErrors = {
            municipality: !municipality,
            workingHours: !workingHours,
            EmploymentPeriod: !EmploymentPeriod,
            ChildAge: !ChildAge,
            NannyAge: !NannyAge,
            LevelOfStudy: !LevelOfStudy,
            LevelOfExperience: !LevelOfExperience,
            // StartDate: !StartDate,
            workingDays: workingDays.length === 0,
        };
        setErrors(newErrors);

        if (!newErrors.municipality && !newErrors.workingHours && !newErrors.EmploymentPeriod && !newErrors.ChildAge && !newErrors.NannyAge && !newErrors.LevelOfStudy && !newErrors.LevelOfExperience && !newErrors.StartDate && !newErrors.workingDays) {
            navigate('/search_results');
        }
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

                    <FormLabel component="legend" style={{ fontSize: '18px', color: 'black', marginTop: '20px' }}>
                        Ημέρες Απασχόλησης
                    </FormLabel>
                    <FormControl fullWidth error={errors.workingDays} sx={{ marginTop: '10px', maxWidth: 300 }}>
                        <InputLabel
                            id="days-of-week-label"
                            style={{ color: errors.workingDays ? 'red' : 'black' }}
                        >
                            Επιλέξτε ημέρες απασχόλησης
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

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ώρες Απασχόλησης</FormLabel>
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
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε ώρες απασχόλησης</div> 
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ημερομηνία Έναρξης</FormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            format="DD/MM/YYYY"
                            // value={StartDate}
                            // onChange={handleChangeStartDate}
                            // renderInput={(params) => (
                            //     <TextField
                            //         {...params}
                            //         error={errors.StartDate}
                            //         sx={{
                            //             '& .MuiOutlinedInput-root': {
                            //                 '& fieldset': {
                            //                     borderColor: errors.StartDate ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            //                 },
                            //                 '&:hover fieldset': {
                            //                     borderColor: errors.StartDate ? 'red' : 'black',
                            //                 },
                            //                 '&.Mui-focused fieldset': {
                            //                     borderColor: errors.StartDate ? 'red' : '#1976d2',
                            //                 },
                            //             },
                            //         }}
                            //     />
                            // )}
                        />
                    </LocalizationProvider>
                    {/* {errors.StartDate && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε ημερομηνία έναρξης</div> 
                    )} */}

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Διάστημα Απασχόλησης</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε διάστημα απασχόλησης</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={EmploymentPeriod}
                                label=""
                                onChange={handleChangeEmploymentPeriod}
                                error={errors.EmploymentPeriod}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: errors.EmploymentPeriod ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: errors.EmploymentPeriod ? 'red' : 'black',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: errors.EmploymentPeriod ? 'red' : '#1976d2',
                                        },
                                    },
                                }}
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
                    {errors.EmploymentPeriod && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε διάστημα απασχόλησης</div> 
                    )}

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Ηλικία Παιδιού</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε ηλικία παιδιού</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={ChildAge}
                                label=""
                                onChange={handleChangeChildAge}
                                error={errors.ChildAge}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: errors.ChildAge ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: errors.ChildAge ? 'red' : 'black',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: errors.ChildAge ? 'red' : '#1976d2',
                                        },
                                    },
                                }}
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
                    {errors.ChildAge && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε ηλικία παιδιού</div> 
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ηλικία Νταντάς</FormLabel>
                    <TextField
                    id="outlined-textarea"
                    placeholder="π.χ.  22"
                    multiline
                    style={{marginTop: '5px', width: '300px'}}
                    value={NannyAge}
                    onChange={handleChangeNannyAge}
                    error={errors.NannyAge}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: errors.NannyAge ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover fieldset': {
                                borderColor: errors.NannyAge ? 'red' : 'black',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: errors.NannyAge ? 'red' : '#1976d2',
                            },
                        },
                    }}
                    />
                    {errors.NannyAge && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε ηλικία νταντάς</div> 
                    )}

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Επίπεδο Σπουδών</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε επίπεδο σπουδών</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={LevelOfStudy}
                                label=""
                                onChange={handleChangeLevelOfStudy}
                                error={errors.LevelOfStudy}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: errors.LevelOfStudy ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: errors.LevelOfStudy ? 'red' : 'black',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: errors.LevelOfStudy ? 'red' : '#1976d2',
                                        },
                                    },
                                }}
                            >
                                <MenuItem value={'Δευτεροβάθμια'}>Δευτεροβάθμια Επαγγελματική Εκπαίδευση</MenuItem>
                                <MenuItem value={'Επαγγελματική'}>Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                <MenuItem value={'Ανώτατη'}>Ανώτατη Εκπαίδευση</MenuItem>
                                <MenuItem value={'Μεταδευτεροβάθμια'}>Μεταδευτεροβάθμια Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                <MenuItem value={'Διαδικτυακή'}>Διαδικτυακή Εκπαίδευση</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    {errors.LevelOfStudy && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε επίπεδο σπουδών</div> 
                    )}

                    <Box sx={{ maxWidth: 300 }} style={{marginTop: '20px'}}>
                        <FormLabel component="legend" style={{fontSize: '18px', color: 'black'}}>Επίπεδο εμπειρίας</FormLabel>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label" style={{color: 'black'}}>Επιλέξτε επίπεδο εμπειρίας</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={LevelOfExperience}
                                label=""
                                onChange={handleChangeLevelOfExperience}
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
                            >
                                <MenuItem value={1}>Οποιοδήποτε</MenuItem>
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