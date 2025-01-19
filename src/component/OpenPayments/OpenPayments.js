import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { Button, Collapse, Box} from "@mui/material";
import { useNavigate } from 'react-router-dom';

export default function OpenPayments() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);

    const navigate = useNavigate();

    const handleClick1 = () => {
        setChecked1((prev) => !prev);
    };

    const handleClick2 = () => {
        setChecked2((prev) => !prev);
    };

    function handleClickBack() {
        navigate('/payments');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Mairy Bains</div>
                    <Button
                        onClick={handleClick1}
                        checked={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/06/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                        },
                        }}
                    >
                        <Collapse in={checked1}>
                        {
                            // <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                            // </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '850px', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/05/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            // <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                
                            // </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '850px', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/04/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            // <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                
                            // </div>
                        }
                        </Collapse>
                    </Box>

                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '850px', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/03/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            // <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                
                            // </div>
                        }
                        </Collapse>
                    </Box>

                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{ fontWeight: 'bold', width: '850px', textTransform: 'none', justifyContent: 'flex-start', textAlign: 'left'}}
                    > 
                        {"13/02/2025"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            // <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                
                            // </div>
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