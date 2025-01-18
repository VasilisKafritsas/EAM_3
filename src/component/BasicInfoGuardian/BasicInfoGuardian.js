import BlueBox from "../../BlueBox";
import Header from "../Header/Header"
import { useNavigate } from 'react-router-dom';
import {FormLabel, TextField, FormControl, FormControlLabel, RadioGroup, Radio} from '@mui/material';
import React from "react";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';


export default function BasicInfoGuardian() {
    const navigate = useNavigate();
            
    function handleClickBack() {
        navigate('');
    }

    const [FirstName, setFirstName] = React.useState('');
    const [LastName, setLastName] = React.useState('');
    const [FatherName, setFatherName] = React.useState('');
    const [MotherName, setMotherName] = React.useState('');
    const [AFM, setAFM] = React.useState('');
    const [AMKA, setAMKA] = React.useState('');
    const [IdentityNumber, setIdentityNumber] = React.useState('');
    const [City, setCity] = React.useState('');
    const [StreetAddress, setStreetAddress] = React.useState('');
    const [StreetAddressNumber, setStreetAddressNumber] = React.useState('');
    const [PostalCode, setPostalCode] = React.useState('');
    const [LandlineNumber, setLandlineNumber] = React.useState('');
    const [MobileNumber, setMobileNumber] = React.useState('');
    const [Email, setEmail] = React.useState('');
    // const [BirthDate, setBirthDate] = React.useState(null);
    const [ChildAMKA, setChildAMKA] = React.useState('');

    const [errors, setErrors] = React.useState({
        FirstName: false,
        LastName: false,
        FatherName: false,
        MotherName: false,
        AFM: false,
        AMKA: false,
        IdentityNumber: false,
        City: false,
        StreetAddress: false,
        StreetAddressNumber: false,
        PostalCode: false,
        LandlineNumber: false,
        MobileNumber: false,
        Email: false,
        BirthDate: false,
        ChildAMKA: false,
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


    // const handleChangeBirthDate = (event) => {
    //     setBirthDate(event.target.value);
    //     setErrors((prev) => ({ ...prev, BirthDate: false }));
    // };

    const handleChangeChildAMKA = (event) => {
        setChildAMKA(event.target.value);
        setErrors((prev) => ({ ...prev, ChildAMKA: false }));
    };

    function handleClick() {
        const newErrors = {
            FirstName: !FirstName,
            LastName: !LastName,
            FatherName: !FatherName,
            MotherName: !MotherName,
            AFM: !AFM,
            AMKA: !AMKA,
            IdentityNumber: !IdentityNumber,
            City: !City,
            StreetAddress: !StreetAddress,
            StreetAddressNumber: !StreetAddressNumber,
            PostalCode: !PostalCode,
            LandlineNumber: !LandlineNumber,
            MobileNumber: !MobileNumber,
            Email: !Email,
            // BirthDate: !BirthDate,
            ChildAMKA: !ChildAMKA,
        };
        setErrors(newErrors);

        if (!newErrors.FirstName && 
            !newErrors.LastName &&
            !newErrors.FatherName && 
            !newErrors.MotherName && 
            !newErrors.AFM && 
            !newErrors.AMKA && 
            !newErrors.IdentityNumber && 
            !newErrors.City &&
            !newErrors.StreetAddress &&
            !newErrors.StreetAddressNumber &&
            !newErrors.PostalCode &&
            !newErrors.LandlineNumber &&
            !newErrors.MobileNumber &&
            !newErrors.Email &&
            !newErrors.BirthDate&&
            !newErrors.ChildAMKA) {
                navigate('');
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

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Στοιχεία Παιδιού</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>ΑΜΚΑ Παιδιού *</FormLabel>
                    <TextField
                        id="outlined-textarea"
                        placeholder="π.χ.  12345678901"
                        required
                        style={{marginTop: '5px', width: '300px'}}
                        value={ChildAMKA}
                        label=""
                        onChange={handleChangeChildAMKA}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.ChildAMKA ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.ChildAMKA ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: errors.ChildAMKA ? 'red' : '#1976d2',
                            },
                        }}
                    />  <br/>
                    {errors.ChildAMKA && (
                        <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ είσαγετε το ΑΜΚΑ του παιδιού σας</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Ημερομηνία Γέννησης Παιδιού *</FormLabel>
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
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Σχέση αιτούντος με παιδί</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="parent"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="parent" control={<Radio />} label="Γονέας" />
                            <FormControlLabel value="guardian" control={<Radio />} label="Κηδεμόνας" />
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