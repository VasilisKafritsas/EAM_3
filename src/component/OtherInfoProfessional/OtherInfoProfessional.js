import BlueBox from "../../BlueBox";
import Header from "../Header/Header"
import { useNavigate } from 'react-router-dom';
import {FormLabel, TextField, FormControl, FormControlLabel, RadioGroup, Radio, Box, InputLabel, Select, MenuItem} from '@mui/material';
import React from "react";

export default function OtherInfoProfessional() {
    const navigate = useNavigate();
            
    function handleClickBack() {
        navigate('/basic_info_professional');
    }

    const [educationLevel, setEducationLevel] = React.useState('');
    const [subOptions, setSubOptions] = React.useState([]);
    const [selectedFile1, setSelectedFile1] = React.useState(null);
    const [selectedFile2, setSelectedFile2] = React.useState(null);
    const [selectedFile3, setSelectedFile3] = React.useState(null);
    const [selectedFile4, setSelectedFile4] = React.useState(null);
    const [selectedFile5, setSelectedFile5] = React.useState(null);
    const [selectedFile6, setSelectedFile6] = React.useState(null);
    const [selectedFile7, setSelectedFile7] = React.useState(null);
    //const [error, setError] = React.useState({selectedFile1: false});
    const [error, setError] = React.useState(false);

    const handleChangeEducationLevel = (event) => {
        const level = event.target.value;
        setEducationLevel(level);
        setError(false);

        switch(level) {
            case 10:
                setSubOptions(['Πτυχίο ΕΠΑΛ της ειδικότητας «Βοηθός Βρεφονηπιοκόμων» επίπεδο 4 ΕΠΠ ή ισότιμος τίτλος', 'Πτυχίο Τεχνικού Επαγγελματικού Λυκείου (ΤΕΛ) του τομέα Κοινωνικών Υπηρεσιών, Τμήματος Βοηθών Βρεφοκόμων Παιδοκόμων ή ισότιμος τίτλος', 'Πτυχίο του Τμήματος Ειδίκευσης συναφούς ειδικότητας του Κλάδου Κοινωνικής Πρόνοιας Ενιαίου Πολυκλαδικού Λυκείου (ΕΠΛ) ή ισότιμος τίτλος', 'Πτυχίο Τεχνικού Επαγγελματικού Εκπαιδευτηρίου (ΤΕΕ) Β΄ Κύκλου της ειδικότητας Βοηθός Βρεφονηπιοκόμων ή ισότιμος τίτλος', 'Πτυχίο ΕΠΑΣ μαθητείας ΟΑΕΔ ειδικότητας «Βοηθός Γενικής Βρεφονηπιοκομίας» επίπεδο 4 ΕΠΠ ή ισότιμος τίτλος', 'Πτυχίο Τεχνικού Επαγγελματικού Εκπαιδευτηρίου (ΤΕΕ) Α΄ Κύκλου της ειδικότητας', 'Βοηθός Βρεφονηπιοκόμων ή ισότιμος τίτλος']);
                break;
            case 20:
                setSubOptions(['Πτυχίο ΕΠΑΣ μαθητείας ΟΑΕΔ ειδικότητας «Βοηθός Γενικής Βρεφονηπιοκομίας» επίπεδο 3 ή ισότιμος τίτλος']);
                break;
            case 30:
                setSubOptions(['Πτυχίο ΑΕΙ Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Τμήμα Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Σχολή Διοικητικών, Οικονομικών και Κοινωνικών Επιστημών/ Πανεπιστήμιο Δυτικής Αττικής ή ισότιμος τίτλος', 'Πτυχίο ΑΕΙ Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Τμήμα Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Σχολή Κοινωνικών Επιστημών/ Διεθνές Πανεπιστήμιο της Ελλάδας ή ισότιμος τίτλος', 'Πτυχίο ΑΕΙ Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Τμήμα Αγωγής και Φροντίδας στην Πρώιμη Παιδική Ηλικία/ Σχολή Κοινωνικών Επιστημών/ Πανεπιστήμιο Ιωαννίνων ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Προσχολικής Αγωγής/ Τμήμα Προσχολικής Αγωγής/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ ΤΕΙ Αθήνας ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Προσχολικής Αγωγής/ Τμήμα Προσχολικής Αγωγής/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ Αλεξάνδρειο Τεχνολογικό Εκπαιδευτικό Ίδρυμα Θεσσαλονίκης ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Προσχολικής Αγωγής/ Τμήμα Προσχολικής Αγωγής/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ ΤΕΙ Ηπείρου ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Βρεφονηπιοκομίας/ Τμήμα Βρεφονηπιοκομίας/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ ΤΕΙ Αθήνας ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Βρεφονηπιοκομίας/ Τμήμα Βρεφονηπιοκομίας/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ ΤΕΙ Θεσσαλονίκης ή ισότιμος τίτλος', 'Πτυχίο ΤΕΙ Βρεφονηπιοκομίας/ Τμήμα Βρεφονηπιοκομίας/ Σχολή Επαγγελμάτων Υγείας και Πρόνοιας/ ΤΕΙ Ηπείρου ή ισότιμος τίτλος', 'Πτυχίο Ανωτέρας Σχολής Νηπιοβρεφοκόμων του Κέντρου Βρεφών «Η ΜΗΤΕΡΑ»', 'Πτυχίο Ανωτέρας Σχολής Νηπιοβρεφοκόμων του ΠΙΚΠΑ Ιωαννίνων']);
                break;
            case 40:
                setSubOptions(['Δίπλωμα Επαγγελματικής Ειδικότητας, Εκπαίδευσης και Κατάρτισης Επιπέδου 5 ΙΕΚ -Ειδικότητα: Προσχολική Αγωγή Δραστηριοτήτων Δημιουργίας και Έκφρασης ή ισότιμος τίτλος.', 'Δίπλωμα Επαγγελματικής Ειδικότητας, Εκπαίδευσης και Κατάρτισης Επιπέδου 5 ΙΕΚ – Ειδικότητα: Προσχολική Αγωγή Ημερήσιας Φροντίδας παιδιών με ειδικές ανάγκες ή ισότιμος τίτλος.', 'Δίπλωμα Επαγγελματικής Ειδικότητας, Εκπαίδευσης και Κατάρτισης Επιπέδου 5 ΙΕΚ -Ειδικότητα: Βοηθός Βρεφονηπιοκόμων ή ισότιμος τίτλος.', 'Δίπλωμα Επαγγελματικής Ειδικότητας, Εκπαίδευσης και Κατάρτισης Επιπέδου 5 Μεταλυκειακού έτους Μαθητείας ΕΠΑΛ -Ειδικότητα: Βοηθός Βρεφονηπιοκόμων ή ισότιμος τίτλος.']);
                break;
            case 50:
                setSubOptions(['Διαδικτυακή εκπαίδευση']);
                break;
            default:
                setSubOptions([]);
        }

    };

    const handleFileChange1 = (event) => {
        setSelectedFile1(event.target.files[0]);
        setError(false);
    };


    const handleClick = () => {
        if (!educationLevel) {
            setError(true);
            return;
        }
        if (!selectedFile1) {
            setError(true);
            return;
        }
        if (!selectedFile2) {
            setError(true);
            return;
        }
        if (!selectedFile3) {
            setError(true);
            return;
        }
        if (!selectedFile4) {
            setError(true);
            return;
        }
        if (!selectedFile5) {
            setError(true);
            return;
        }
        if (!selectedFile6) {
            setError(true);
            return;
        }
        navigate('/terms_acceptance_professional');
    };


    const handleFileChange2 = (event) => {
        setSelectedFile2(event.target.files[0]);
        setError(false);
    };

    const handleFileChange3 = (event) => {
        setSelectedFile3(event.target.files[0]);
        setError(false);
    };

    const handleFileChange4 = (event) => {
        setSelectedFile4(event.target.files[0]);
        setError(false);
    };

    const handleFileChange5 = (event) => {
        setSelectedFile5(event.target.files[0]);
        setError(false);
    };

    const handleFileChange6 = (event) => {
        setSelectedFile6(event.target.files[0]);
        setError(false);
    };

    const handleFileChange7 = (event) => {
        setSelectedFile7(event.target.files[0]);
    };


    return (
        <div>
            <Header/>

            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold', textDecoration: 'underline'}}>Συμπλήρωση Λοιπών Στοιχείων</div>

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Εκπαίδευση και Πιστοποιήσεις</div>

                    <Box sx={{ marginTop: '20px' }}>
                        <FormLabel component="legend" style={{ fontSize: '18px', color: 'black' }}>Επίπεδο Εκπαίδευσης *</FormLabel>
                        <div style={{ display: 'flex', flexDirection: 'row', gap: '20px' }}>
                            <div>
                                <FormControl fullWidth style={{ maxWidth: '300px', minWidth: '300px' }}>
                                    <InputLabel id="demo-simple-select-label" style={{ color: 'black' }}>Επιλέξτε</InputLabel>
                                    <Select
                                        labelId="demo-simple-select-label"
                                        id="demo-simple-select"
                                        value={educationLevel}
                                        label=""
                                        onChange={handleChangeEducationLevel}
                                        sx={{
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                borderColor: error && !educationLevel ? 'red' : 'rgba(0, 0, 0, 0.23)',
                                            },
                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                borderColor: error && !educationLevel ? 'red' : 'black',
                                            },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                borderColor: error && !educationLevel ? 'red' : '#1976d2',
                                            },
                                        }}
                                    >
                                        <MenuItem value={10}>Δευτεροβάθμια Επαγγελματική Εκπαίδευση</MenuItem>
                                        <MenuItem value={20}>Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                        <MenuItem value={30}>Ανώτατη Εκπαίδευση</MenuItem>
                                        <MenuItem value={40}>Μεταδευτεροβάθμια Επαγγελματική Εκπαίδευση/Κατάρτηση</MenuItem>
                                        <MenuItem value={50}>Διαδικτυακή Εκπαίδευση</MenuItem>
                                    </Select>
                                </FormControl>
                                {error && !educationLevel && (
                                    <div style={{ color: 'red', marginTop: '8px' }}>Παρακαλώ επιλέξτε το επίπεδο εκπαίδευσης</div>
                                )}
                            </div>
                            <div style={{
                                backgroundColor: '#ffc4c4',
                                border: '1px solid #ff3d3d',
                                borderRadius: '8px',
                                padding: '10px',
                                maxWidth: '600px',
                                fontSize: '14px',
                                textAlign: 'left'
                            }}>
                                Αν δεν ανήκετε στις παραπάνω ειδικότητες πρέπει να παρακολουθήσετε το 
                                <a href="https://howto.gov.gr/login/?wantsurl=/course/view.php?id=59"> Διαδικτυακό Μάθημα Επαγγελματιών Νταντάδων </a>
                                και αφού το ολοκληρώσετε με επιτυχία να επιστρέψετε στην εφαρμογή και στο <b>Επίπεδο Εκπαίδευσης </b>
                                να επιλέξετε <b>Διαδικτυακή Εκπαίδευση</b>
                            </div>
                        </div>
                    </Box>

                    {subOptions.length > 0 && (
                        <Box sx={{ maxWidth: 800 }} style={{ marginTop: '20px' }}>
                            <FormLabel component="legend" style={{ fontSize: '18px', color: 'black' }}>Ειδικότητα *</FormLabel>
                            <RadioGroup>
                                {subOptions.map((option, index) => (
                                    <FormControlLabel
                                        key={index}
                                        value={option}
                                        control={<Radio />}
                                        label={option}
                                    />
                                ))}
                            </RadioGroup>
                        </Box>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Εκπαίδευση/Δικαιολογητικό 1ο *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange1}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile1 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile1 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile1 ? 'red' : '#1976d2',
                            },
                        }}
                    /> 
                    
                    {selectedFile1 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile1.name}
                        </div>
                    )}  <br/>

                    {error && !selectedFile1 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το δικαιολογητικό εκπαίδευσης σας</div>
                    )}

                    <FormControl style={{marginTop: '20px'}}>
                        <FormLabel id="demo-radio-buttons-group-label" style={{fontSize: '18px', color: 'black'}}>Πιστοποίηση σε Πρώτες Βοήθειες</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="yes"
                            name="radio-buttons-group"
                        >
                            <FormControlLabel value="yes" control={<Radio />} label="Ναι" />
                            <FormControlLabel value="no" control={<Radio />} label="Όχι" />
                        </RadioGroup>
                    </FormControl> <br/>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πιστοποιητικό Πρώτων Βοηθειών *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange2}
                        //inputProps={{ accept: '.pdf, .doc, .docx, .jpg, .png' }}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile2 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile2 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile2 ? 'red' : '#1976d2',
                            },
                        }}
                        
                    /> 
                    
                    {selectedFile2 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile2.name}
                        </div>
                    )}  <br/>

                    {error && !selectedFile2 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το πιστοποιητικό πρώτων βοηθειών σας</div>
                    )}

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Πιστοποιητικά Υγείας</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πιστοποιητικό Υγείας - Παθολόγος/Γενικός Ιατρός *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange3}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile3 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile3 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile3 ? 'red' : '#1976d2',
                            },
                        }}
                    /> 

                    {selectedFile3 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile3.name}
                        </div>
                    )}  <br/>

                    {error && !selectedFile3 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το πιστοποιητικό σας από Παθολόγο/Γενικό Ιατρό</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πιστοποιητικό Υγείας - Δερματολόγος *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange4}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile4 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile4 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile4 ? 'red' : '#1976d2',
                            },
                        }}
                    /> 

                    {selectedFile4 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile4.name}
                        </div>
                    )}  <br/>

                    {error && !selectedFile4 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το πιστοποιητικό σας από Δερματολόγο</div>
                    )}

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πιστοποιητικό Υγείας - Ψυχικής Υγείας *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange5}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile5 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile5 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile5 ? 'red' : '#1976d2',
                            },
                        }}
                    /> 

                    {selectedFile5 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile5.name}
                        </div>
                    )}  <br/>

                    {error && !selectedFile5 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το πιστοποιητικό σας Ψυχικής Υγείας</div>
                    )}

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Άλλα Πιστοποιητικά και Υπεύθυνη Δήλωση</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Απόσπασμα ποινικού μητρώου γενικής χρήσης (διευκρίνηση: τελευταίου τριμήνου) *</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange6}
                        style={{ marginTop: '10px', display: 'block' }}
                        required
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile6 ? 'red' : 'rgba(0, 0, 0, 0.23)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile6 ? 'red' : 'black',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: error && !selectedFile6 ? 'red' : '#1976d2',
                            },
                        }}
                    /> 

                    {selectedFile6 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile6.name}
                        </div>
                    )}  <br/>
                    
                    {error && !selectedFile6 && (
                        <div style={{ color: 'red'}}>Παρακαλώ επισυνάψτε το απόσπασμα ποινικού μητρώου γενικής χρήσης σας</div>
                    )}

                    <div style={{fontSize: '20px', fontWeight: 'bold', marginTop: '20px'}}>Επιπλέον Στοιχεία για Αλλοδαπούς</div>

                    <FormLabel component="legend" style={{fontSize: '18px', color: 'black', marginTop: '20px'}}>Πιστοποιητικό Γλωσσομάθειας</FormLabel>
                    <TextField
                        type="file"
                        onChange={handleFileChange7}
                        style={{ marginTop: '10px', display: 'block' }}
                    />  

                    {selectedFile7 && (
                        <div style={{ marginTop: '10px', fontSize: '20px' }}>
                            Επιλεγμένο αρχείο: {selectedFile7.name}
                        </div>
                    )} <br/>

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