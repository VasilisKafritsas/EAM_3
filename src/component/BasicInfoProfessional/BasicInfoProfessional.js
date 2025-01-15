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

    const [FirstName, setFirstName] = React.useState('');
    const [LastName, setLastName] = React.useState('');
    const [FatherName, setFatherName] = React.useState('');
    const [MotherName, setMotherName] = React.useState('');
    const [AFM, setAFM] = React.useState('');
    const [AMKA, setAMKA] = React.useState('');
    const [IdentityNumber, setIdentityNumber] = React.useState('');
    const [DOY, setDOY] = React.useState('');
    const [FamilyStatus, setFamilyStatus] = React.useState('');
    const [City, setCity] = React.useState('');
    const [StreetAddress, setStreetAddress] = React.useState('');
    const [StreetAddressNumber, setStreetAddressNumber] = React.useState('');
    const [PostalCode, setPostalCode] = React.useState('');
    const [LandlineNumber, setLandlineNumber] = React.useState('');
    const [MobileNumber, setMobileNumber] = React.useState('');
    const [Email, setEmail] = React.useState('');
    const [Description, setDescription] = React.useState('');
    // const [BirthDate, setBirthDate] = React.useState(null);

    const [errors, setErrors] = React.useState({
        FirstName: false,
        LastName: false,
        FatherName: false,
        MotherName: false,
        AFM: false,
        AMKA: false,
        IdentityNumber: false,
        DOY: false, FamilyStatus:
        false,
        City: false,
        StreetAddress: false,
        StreetAddressNumber: false,
        PostalCode: false,
        LandlineNumber: false,
        MobileNumber: false,
        Email: false,
        Description: false,
        BirthDate: false,
    });

    const handleChangeFirstName = (event) => {
        setFirstName(event.target.value);
        setErrors((prev) => ({ ...prev, FirstName: false }));
    };

    const handleChangetLastName = (event) => {
        setLastName(event.target.value);
        setErrors((prev) => ({ ...prev, LastName: false }));
    };

    const handleChangeFatherName = (event) => {
        setFatherName(event.target.value);
        setErrors((prev) => ({ ...prev, FatherName: false }));
    };

    const handleChangeMotherName = (event) => {
        setMotherName(event.target.value);
        setErrors((prev) => ({ ...prev, MotherName: false }));
    };

    const handleChangeAFM = (event) => {
        setAFM(event.target.value);
        setErrors((prev) => ({ ...prev, AFM: false }));
    };

    const handleChangeAMKA = (event) => {
        setAMKA(event.target.value);
        setErrors((prev) => ({ ...prev, AMKA: false }));
    };

    const handleChangeIdentityNumber = (event) => {
        setIdentityNumber(event.target.value);
        setErrors((prev) => ({ ...prev, IdentityNumber: false }));
    };

    const handleChangeDOY = (event) => {
        setDOY(event.target.value);
        setErrors((prev) => ({ ...prev, DOY: false }));
    };

    const handleChangeFamilyStatus = (event) => {
        setFamilyStatus(event.target.value);
        setErrors((prev) => ({ ...prev, FamilyStatus: false }));
    };

    const handleChangeCity = (event) => {
        setCity(event.target.value);
        setErrors((prev) => ({ ...prev, City: false }));
    };

    const handleChangeStreetAddress = (event) => {
        setStreetAddress(event.target.value);
        setErrors((prev) => ({ ...prev, StreetAddress: false }));
    };

    const handleChangeStreetAddressNumber = (event) => {
        setStreetAddressNumber(event.target.value);
        setErrors((prev) => ({ ...prev, StreetAddressNumber: false }));
    };

    const handleChangePostalCode = (event) => {
        setPostalCode(event.target.value);
        setErrors((prev) => ({ ...prev, PostalCode: false }));
    };

    const handleChangeLandlineNumber = (event) => {
        setLandlineNumber(event.target.value);
        setErrors((prev) => ({ ...prev, LandlineNumber: false }));
    };

    const handleChangeMobileNumber = (event) => {
        setMobileNumber(event.target.value);
        setErrors((prev) => ({ ...prev, MobileNumber: false }));
    };

    const handleChangeEmail = (event) => {
        setEmail(event.target.value);
        setErrors((prev) => ({ ...prev, Email: false }));
    };

    const handleChangeDescription = (event) => {
        setDescription(event.target.value);
        setErrors((prev) => ({ ...prev, Description: false }));
    };

    // const handleChangeBirthDate = (event) => {
    //     setBirthDate(event.target.value);
    //     setErrors((prev) => ({ ...prev, BirthDate: false }));
    // };

    function handleClick() {
        const newErrors = {
            FirstName: !FirstName,
            LastName: !LastName,
            FatherName: !FatherName,
            MotherName: !MotherName,
            AFM: !AFM,
            AMKA: !AMKA,
            IdentityNumber: !IdentityNumber,
            DOY: !DOY,
            FamilyStatus: !FamilyStatus,
            City: !City,
            StreetAddress: !StreetAddress,
            StreetAddressNumber: !StreetAddressNumber,
            PostalCode: !PostalCode,
            LandlineNumber: !LandlineNumber,
            MobileNumber: !MobileNumber,
            Email: !Email,
            Description: !Description,
            // BirthDate: !BirthDate,
        };
        setErrors(newErrors);

        if (!newErrors.FirstName && 
            !newErrors.LastName &&
            !newErrors.FatherName && 
            !newErrors.MotherName && 
            !newErrors.AFM && 
            !newErrors.AMKA && 
            !newErrors.IdentityNumber && 
            !newErrors.DOY && 
            !newErrors.FamilyStatus && 
            !newErrors.City &&
            !newErrors.StreetAddress &&
            !newErrors.StreetAddressNumber &&
            !newErrors.PostalCode &&
            !newErrors.LandlineNumber &&
            !newErrors.MobileNumber &&
            !newErrors.Email &&
            !newErrors.Description &&
            !newErrors.BirthDate) {
                navigate('/other_info_professional');
        }
    }

    const [selectedFile1, setSelectedFile1] = React.useState(null);

    const handleFileChange1 = (event) => {
        setSelectedFile1(event.target.files[0]);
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
                        value={FirstName}
                        label=""
                        onChange={handleChangeFirstName}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FirstName ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FirstName ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FirstName ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.FirstName && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το όνομα σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Επώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Παπαδοπούλου"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={LastName}
                        label=""
                        onChange={handleChangetLastName}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LastName ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LastName ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LastName ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.LastName && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το επώνυμο σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πατρώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Νικόλαος"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={FatherName}
                        label=""
                        onChange={handleChangeFatherName}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FatherName ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FatherName ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.FatherName ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.FatherName && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το πατρώνυμο σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Μητρώνυμο *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Ελένη"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={MotherName}
                        label=""
                        onChange={handleChangeMotherName}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MotherName ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MotherName ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MotherName ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.MotherName && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το μητρώνυμο σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ημερομηνία Γέννησης</FormLabel>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                            <DatePicker format="DD/MM/YYYY"
                                // value={BirthDate}
                                // onChange={handleChangeBirthDate}
                                // renderInput={(params) => (
                                //     <TextField
                                //         {...params}
                                //         error={Boolean(errors.BirthDate)}
                                //         helperText={errors.BirthDate && 'Παρακαλώ εισάγετε την ημερομηνία γέννησης σας'}
                                //         sx={{
                                //             '& .MuiOutlinedInput-notchedOutline': {
                                //                 borderColor: errors.BirthDate ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                //             },
                                //             '&:hover .MuiOutlinedInput-notchedOutline': {
                                //                 borderColor: errors.BirthDate ? 'red' : 'black',
                                //             },
                                //             '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                //                 borderColor: errors.BirthDate ? 'red' : '#1976d2',
                                //             },
                                //         }}
                                //     />
                                // )}
                            >
                            </DatePicker>
                        </DemoContainer>
                    </LocalizationProvider>
                    {/* {errors.BirthDate && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε την ημερομηνία γέννησης σας</div>
                    )} */}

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
                        value={AFM}
                        label=""
                        onChange={handleChangeAFM}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AFM ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AFM ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AFM ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.AFM && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το ΑΦΜ σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>ΑΜΚΑ *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  12345678901"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={AMKA}
                        label=""
                        onChange={handleChangeAMKA}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AMKA ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AMKA ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.AMKA ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.AMKA && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το ΑΜΚΑ σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός Δελτίου Ταυτότητας/Διαβατηρίου *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  ΑΒ123456"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={IdentityNumber}
                        label=""
                        onChange={handleChangeIdentityNumber}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.IdentityNumber ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.IdentityNumber ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.IdentityNumber ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.IdentityNumber && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε τον αριθμό δελτίου ταυτότητας/διαβατηρίου σας</div>
                    )}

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
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.DOY ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.DOY ? 'red' : 'black',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.DOY ? 'red' : '#1976d2',
                                    },
                                }}
                            >
                                <MenuItem value={1}>Α ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={2}>Δ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={3}>ΣΤ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={4}>ΙΒ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={5}>ΙΓ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={6}>ΙΔ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={7}>ΙΖ ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={8}>ΚΑΤΟΙΚΩΝ ΕΞΩΤΕΡΙΚΟΥ</MenuItem>
                                <MenuItem value={9}>ΑΓΙΟΥ ΔΗΜΗΤΡΙΟΥ</MenuItem>
                                <MenuItem value={10}>ΚΑΛΛΙΘΕΑΣ</MenuItem>
                                <MenuItem value={11}>ΝΕΑΣ ΙΩΝΙΑΣ</MenuItem>
                                <MenuItem value={12}>ΝΕΑΣ ΣΜΥΡΝΗΣ</MenuItem>
                                <MenuItem value={13}>ΠΑΛΑΙΟΥ ΦΑΛΗΡΟΥ</MenuItem>
                                <MenuItem value={14}>ΧΑΛΑΝΔΡΙΟΥ</MenuItem>
                                <MenuItem value={15}>ΑΜΑΡΟΥΣΙΟΥ</MenuItem>
                                <MenuItem value={16}>ΑΓΙΩΝ ΑΝΑΡΓΥΡΩΝ</MenuItem>
                                <MenuItem value={17}>ΑΙΓΑΛΕΩ</MenuItem>
                                <MenuItem value={18}>Α ΠΕΡΙΣΤΕΡΙΟΥ</MenuItem>
                                <MenuItem value={19}>ΓΛΥΦΑΔΑΣ</MenuItem>
                                <MenuItem value={20}>Ν. ΗΡΑΚΛΕΙΟΥ</MenuItem>
                                <MenuItem value={21}>ΧΟΛΑΡΓΟΥ</MenuItem>
                                <MenuItem value={22}>ΒΥΡΩΝΟΣ</MenuItem>
                                <MenuItem value={23}>ΚΗΦΙΣΙΑΣ</MenuItem>
                                <MenuItem value={24}>Β ΠΕΡΙΣΤΕΡΙΟΥ</MenuItem>
                                <MenuItem value={25}>Φ.Α.Ε. ΑΘΗΝΩΝ</MenuItem>
                                <MenuItem value={26}>ΗΛΙΟΥΠΟΛΗΣ</MenuItem>
                                <MenuItem value={27}>ΨΥΧΙΚΟΥ</MenuItem>
                                <MenuItem value={28}>ΓΑΛΑΤΣΙΟΥ</MenuItem>
                                <MenuItem value={29}>Α ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={30}>Γ ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={31}>Δ ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={32}>Ε ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={33}>Φ.Α.Ε. ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={34}>ΠΛΟΙΩΝ ΠΕΙΡΑΙΑ</MenuItem>
                                <MenuItem value={35}>ΜΟΣΧΑΤΟΥ</MenuItem>
                                <MenuItem value={36}>ΝΙΚΑΙΑΣ</MenuItem>
                                <MenuItem value={37}>ΑΧΑΡΝΩΝ</MenuItem>
                                <MenuItem value={38}>ΕΛΕΥΣΙΝΑΣ</MenuItem>
                                <MenuItem value={39}>ΚΟΠΩΠΙΟΥ</MenuItem>
                                <MenuItem value={40}>ΠΑΛΛΗΝΗΣ</MenuItem>
                                <MenuItem value={41}>ΘΗΒΩΝ</MenuItem>
                                <MenuItem value={42}>ΛΙΒΑΔΕΙΑΣ</MenuItem>
                                <MenuItem value={43}>ΜΕΣΟΛΟΓΓΙΟΥ</MenuItem>
                                <MenuItem value={44}>ΑΓΡΙΝΙΟΥ</MenuItem>
                                <MenuItem value={45}>ΚΑΡΠΕΝΗΣΙΟΥ</MenuItem>
                                <MenuItem value={46}>ΚΥΜΗΣ</MenuItem>
                                <MenuItem value={47}>ΧΑΛΚΙΔΑΣ</MenuItem>
                                <MenuItem value={48}>ΛΑΜΙΑΣ</MenuItem>
                                <MenuItem value={49}>ΑΜΦΙΣΣΑΣ</MenuItem>
                                <MenuItem value={50}>ΑΡΓΟΥΣ</MenuItem>
                                <MenuItem value={51}>ΝΑΥΠΛΙΟΥ</MenuItem>
                                <MenuItem value={52}>ΤΡΙΠΟΛΗΣ</MenuItem>
                                <MenuItem value={53}>ΑΙΓΙΟΥ</MenuItem>
                                <MenuItem value={54}>Α ΠΑΤΡΩΝ</MenuItem>
                                <MenuItem value={55}>Γ ΠΑΤΡΩΝ</MenuItem>
                                <MenuItem value={56}>ΑΜΑΛΙΑΔΑΣ</MenuItem>
                                <MenuItem value={57}>ΠΥΡΓΟΥ</MenuItem>
                                <MenuItem value={58}>ΚΟΡΙΝΘΟΥ</MenuItem>
                                <MenuItem value={59}>ΣΠΑΡΤΗΣ</MenuItem>
                                <MenuItem value={60}>ΚΑΛΑΜΑΤΑΣ</MenuItem>
                                <MenuItem value={61}>ΚΑΡΔΙΤΣΑΣ</MenuItem>
                                <MenuItem value={62}>Α ΛΑΡΙΣΑΣ</MenuItem>
                                <MenuItem value={63}>Β-Γ ΛΑΡΙΣΑΣ</MenuItem>
                                <MenuItem value={64}>ΒΟΛΟΥ</MenuItem>
                                <MenuItem value={65}>Ν. ΙΩΝΙΑΣ ΒΟΛΟΥ</MenuItem>
                                <MenuItem value={66}>ΤΡΙΚΑΛΩΝ</MenuItem>
                                <MenuItem value={67}>ΒΕΡΟΙΑΣ</MenuItem>
                                <MenuItem value={68}>Α ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={69}>Δ ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={70}>Ε ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={71}>ΣΤ ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={72}>Ζ ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={73}>ΛΑΓΚΑΔΑ</MenuItem>
                                <MenuItem value={74}>Φ.Α.Ε. ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={75}>Η ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={76}>ΚΑΛΑΜΑΡΙΑΣ</MenuItem>
                                <MenuItem value={77}>ΑΜΠΕΛΟΚΗΠΩΝ</MenuItem>
                                <MenuItem value={78}>ΙΩΝΙΑΣ ΘΕΣΣΑΛΟΝΙΚΗΣ</MenuItem>
                                <MenuItem value={79}>ΚΑΣΤΟΡΙΑΣ</MenuItem>
                                <MenuItem value={80}>ΚΙΛΚΙΣ</MenuItem>
                                <MenuItem value={81}>ΓΡΕΒΕΝΩΝ</MenuItem>
                                <MenuItem value={82}>ΠΤΟΛΕΜΑΙΔΑΣ</MenuItem>
                                <MenuItem value={83}>ΚΟΖΑΝΗΣ</MenuItem>
                                <MenuItem value={84}>ΓΙΑΝΝΙΤΣΩΝ</MenuItem>
                                <MenuItem value={85}>ΕΔΕΣΣΑΣ</MenuItem>
                                <MenuItem value={86}>ΚΑΤΕΡΙΝΗΣ</MenuItem>
                                <MenuItem value={87}>ΦΛΩΡΙΝΑΣ</MenuItem>
                                <MenuItem value={88}>ΠΟΛΥΓΥΡΟΥ</MenuItem>
                                <MenuItem value={89}>ΝΕΩΝ ΜΟΥΔΑΝΙΩΝ</MenuItem>
                                <MenuItem value={90}>ΔΡΑΜΑΣ</MenuItem>
                                <MenuItem value={91}>ΑΛΕΞΑΝΔΡΟΥΠΟΛΗΣ</MenuItem>
                                <MenuItem value={92}>ΟΡΕΣΤΙΑΔΑΣ</MenuItem>
                                <MenuItem value={93}>ΚΑΒΑΛΑΣ</MenuItem>
                                <MenuItem value={94}>ΞΑΝΘΗΣ</MenuItem>
                                <MenuItem value={95}>ΚΟΜΟΤΗΝΗΣ</MenuItem>
                                <MenuItem value={96}>ΣΕΡΡΩΝ</MenuItem>
                                <MenuItem value={97}>ΑΡΤΑΣ</MenuItem>
                                <MenuItem value={98}>ΗΓΟΥΜΕΝΙΤΣΑΣ</MenuItem>
                                <MenuItem value={99}>ΙΩΑΝΝΙΝΩΝ</MenuItem>
                                <MenuItem value={100}>ΠΡΕΒΕΖΑΣ</MenuItem>
                                <MenuItem value={101}>ΘΗΡΑΣ</MenuItem>
                                <MenuItem value={102}>ΝΑΞΟΥ</MenuItem>
                                <MenuItem value={103}>ΠΑΡΟΥ</MenuItem>
                                <MenuItem value={104}>ΣΥΡΟΥ</MenuItem>
                                <MenuItem value={105}>ΜΥΚΟΝΟΥ</MenuItem>
                                <MenuItem value={106}>ΜΥΤΙΛΗΝΗΣ</MenuItem>
                                <MenuItem value={107}>ΣΑΜΟΥ</MenuItem>
                                <MenuItem value={108}>ΧΙΟΥ</MenuItem>
                                <MenuItem value={109}>ΚΩ</MenuItem>
                                <MenuItem value={110}>ΡΟΔΟΥ</MenuItem>
                                <MenuItem value={111}>ΗΡΑΚΛΕΙΟΥ</MenuItem>
                                <MenuItem value={112}>ΑΓΙΟΥ ΝΙΚΟΛΑΟΥ</MenuItem>
                                <MenuItem value={113}>ΡΕΘΥΜΝΟΥ</MenuItem>
                                <MenuItem value={114}>ΧΑΝΙΩΝ</MenuItem>
                                <MenuItem value={115}>ΖΑΚΥΝΘΟΥ</MenuItem>
                                <MenuItem value={116}>ΚΕΡΚΥΡΑΣ</MenuItem>
                                <MenuItem value={117}>ΑΡΓΟΣΤΟΛΙΟΥ</MenuItem>
                                <MenuItem value={118}>ΛΕΥΚΑΔΑΣ</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    {errors.DOY && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το ΔΟΥ σας</div>
                    )}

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
                                sx={{
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.FamilyStatus ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.FamilyStatus ? 'red' : 'black',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.FamilyStatus ? 'red' : '#1976d2',
                                    },
                                }}
                            >
                                <MenuItem value={10}>Άγαμος/Άγαμη</MenuItem>
                                <MenuItem value={20}>Παντρεμένος/Παντρεμένη</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    {errors.FamilyStatus && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε την οικογενειακή σας κατάσταση</div>
                    )}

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
                    <TextField
                        type="file"
                        onChange={handleFileChange1}
                        style={{ marginTop: '10px', display: 'block' }}
                    />

                    {selectedFile1 && (
                        <div style={{marginTop: '10px', fontSize: '18px' }}>
                            Επιλεγμένο αρχείο: {selectedFile1.name}
                        </div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πόλη *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Αθήνα"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={City}
                        label=""
                        onChange={handleChangeCity}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.City ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.City ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.City ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.City && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε την πόλη διαμονή σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Οδός *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  Ερμού"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={StreetAddress}
                        label=""
                        onChange={handleChangeStreetAddress}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddress ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddress ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddress ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.StreetAddress && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε την οδό σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  25"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={StreetAddressNumber}
                        label=""
                        onChange={handleChangeStreetAddressNumber}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddressNumber ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddressNumber ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.StreetAddressNumber ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.StreetAddressNumber && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε τον αριθμο της οδού σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ταχυδρομικός Κώδικας *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  12345"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={PostalCode}
                        label=""
                        onChange={handleChangePostalCode}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.PostalCode ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.PostalCode ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.PostalCode ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.PostalCode && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε τον ταχυδρομικό σας κώδικα</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός σταθερού τηλεφώνου *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  2101234567"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={LandlineNumber}
                        label=""
                        onChange={handleChangeLandlineNumber}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LandlineNumber ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LandlineNumber ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.LandlineNumber ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.LandlineNumber && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε τον αριθμό σταθερού τηλεφώνου σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Αριθμός κινητού τηλεφώνου *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  6912345678"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={MobileNumber}
                        label=""
                        onChange={handleChangeMobileNumber}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MobileNumber ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MobileNumber ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.MobileNumber ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.MobileNumber && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε τον αριθμό κινητού τηλεφώνου σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Email *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  example@gmail.com"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={Email}
                        label=""
                        onChange={handleChangeEmail}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Email ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Email ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Email ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.Email && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το email σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Περιγραφή *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="Περιγράψτε τον εαυτό σας..."
                        required
                        multiline
                        rows={5}
                        style={{marginTop: '5px', width: '400px'}}
                        value={Description}
                        label=""
                        onChange={handleChangeDescription}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Description ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Description ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.Description ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.Description && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε μια σύντομη περιγραφή του εαυτού σας</div>
                    )}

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