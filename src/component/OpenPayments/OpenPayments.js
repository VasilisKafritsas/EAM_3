import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { Button, Collapse, Box} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import image from './image.png';

export default function OpenPayments() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);
    const [checked4, setChecked4] = React.useState(false);
    const [checked5, setChecked5] = React.useState(false);

    const navigate = useNavigate();

    const handleClick1 = () => {
        setChecked1((prev) => !prev);
    };

    const handleClick2 = () => {
        setChecked2((prev) => !prev);
    };

    const handleClick3 = () => {
        setChecked3((prev) => !prev);
    };

    const handleClick4 = () => {
        setChecked4((prev) => !prev);
    };

    const handleClick5 = () => {
        setChecked5((prev) => !prev);
    };


    function handleClickBack() {
        navigate('/payments');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold', marginLeft: '40px'}}>Mairy Bains</div>
                    <Button
                        onClick={handleClick1}
                        checked={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '92vw', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/06/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '92vw',
                        },
                        }}
                    >
                        <Collapse in={checked1}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px', display: 'flex', flexDirection: 'row'}}> 
                                <div style={{width: '250px'}}>
                                    1. Παραλαβή κουπονιού voucher <br/>
                                    <div style={{marginLeft: '17px'}}>Για να παραλάβετε το voucher: πατήστε το link ή σκανάρετε το QR κωδικό στα δεξιά. </div> <br/>
                                    <a href="https://www.google.com" style={{marginLeft: '180px'}}>VOUCHER</a>
                                </div>
                                <img src={image} alt="QR Code" style={{width: '100px', height: '100px', marginLeft: '20px', alignSelf: 'center'}}/>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                                    <div style={{marginLeft: '40px'}}> 2. Επιβεβαίωση λήψης voucher </div>
                                    <button className="SearchProfessionalButton">
                                        Λήφθηκε
                                    </button>
                                </div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '92vw', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/05/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '92vw',
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px', display: 'flex', flexDirection: 'row'}}> 
                                <div style={{width: '250px'}}>
                                    1. Παραλαβή κουπονιού voucher <br/>
                                    <div style={{marginLeft: '17px'}}>Για να παραλάβετε το voucher: πατήστε το link ή σκανάρετε το QR κωδικό στα δεξιά. </div> <br/>
                                    <a href="https://www.google.com" style={{marginLeft: '180px'}}>VOUCHER</a>
                                </div>
                                <img src={image} alt="QR Code" style={{width: '100px', height: '100px', marginLeft: '20px', alignSelf: 'center'}}/>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                                    <div style={{marginLeft: '40px'}}> 2. Επιβεβαίωση λήψης voucher </div>
                                    <button className="SearchProfessionalButton">
                                        Λήφθηκε
                                    </button>
                                </div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick3}
                        checked2={checked3}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '92vw', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/04/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '92vw',
                        },
                        }}
                    >
                        <Collapse in={checked3}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px', display: 'flex', flexDirection: 'row'}}> 
                                <div style={{width: '250px'}}>
                                    1. Παραλαβή κουπονιού voucher <br/>
                                    <div style={{marginLeft: '17px'}}>Για να παραλάβετε το voucher: πατήστε το link ή σκανάρετε το QR κωδικό στα δεξιά. </div> <br/>
                                    <a href="https://www.google.com" style={{marginLeft: '180px'}}>VOUCHER</a>
                                </div>
                                <img src={image} alt="QR Code" style={{width: '100px', height: '100px', marginLeft: '20px', alignSelf: 'center'}}/>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                                    <div style={{marginLeft: '40px'}}> 2. Επιβεβαίωση λήψης voucher </div>
                                    <button className="SearchProfessionalButton">
                                        Λήφθηκε
                                    </button>
                                </div>
                            </div>
                        }
                        </Collapse>
                    </Box>

                    <Button
                        onClick={handleClick4}
                        checked2={checked4}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '92vw', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/03/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '92vw',
                        },
                        }}
                    >
                        <Collapse in={checked4}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px', display: 'flex', flexDirection: 'row'}}> 
                                <div style={{width: '250px'}}>
                                    1. Παραλαβή κουπονιού voucher <br/>
                                    <div style={{marginLeft: '17px'}}>Για να παραλάβετε το voucher: πατήστε το link ή σκανάρετε το QR κωδικό στα δεξιά. </div> <br/>
                                    <a href="https://www.google.com" style={{marginLeft: '180px'}}>VOUCHER</a>
                                </div>
                                <img src={image} alt="QR Code" style={{width: '100px', height: '100px', marginLeft: '20px', alignSelf: 'center'}}/>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                                    <div style={{marginLeft: '40px'}}> 2. Επιβεβαίωση λήψης voucher </div>
                                    <button className="SearchProfessionalButton">
                                        Λήφθηκε
                                    </button>
                                </div>
                            </div>
                        }
                        </Collapse>
                    </Box>

                    <Button
                        onClick={handleClick5}
                        checked2={checked5}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '92vw', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/02/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '92vw',
                        },
                        }}
                    >
                        <Collapse in={checked5}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px', display: 'flex', flexDirection: 'row'}}> 
                                <div style={{width: '250px'}}>
                                    1. Παραλαβή κουπονιού voucher <br/>
                                    <div style={{marginLeft: '17px'}}>Για να παραλάβετε το voucher: πατήστε το link ή σκανάρετε το QR κωδικό στα δεξιά. </div> <br/>
                                    <a href="https://www.google.com" style={{marginLeft: '180px'}}>VOUCHER</a>
                                </div>
                                <img src={image} alt="QR Code" style={{width: '100px', height: '100px', marginLeft: '20px', alignSelf: 'center'}}/>
                                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                                    <div style={{marginLeft: '40px'}}> 2. Επιβεβαίωση λήψης voucher </div>
                                    <button className="SearchProfessionalButton">
                                        Λήφθηκε
                                    </button>
                                </div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    
                    <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', marginTop: '20px' }}>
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
                            marginBottom: '30px',
                            marginLeft: '20px'}}
                        onClick={handleClickBack}
                    >
                        Πίσω
                    </button>
                    </div>
                </div>
            </div>
        </div>
    )
}