import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import React from "react";
import { Button, Collapse, Box} from "@mui/material";
import { useNavigate } from 'react-router-dom';

export default function ProfessionalSpecifications() {
    const [checked1, setChecked] = React.useState(false);

    const navigate = useNavigate();

    const handleClick = () => {
        setChecked((prev) => !prev);
    };

    const handleClick2 = () => {
        navigate('/basic_info_professional');
    };

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Προδιαγραφές Νταντάδων</div>
                    <Button
                        onClick={handleClick}
                        checked={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '770px', textTransform: 'none'}}
                    > 
                        {"Ποιός μπορεί να γίνει επαγγελματίας νταντά;"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 770,
                            marginBottom: 2,
                        },
                        }}
                    >
                        <Collapse in={checked1}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                `- Όποιος έχει συμπληρώσει το 18ο έτος της ηλικίας του`
                                }</div>
                                <div>{
                                `- Όποιος είναι Έλληνας ή αλλοδαπός πολίτης που διαμένει μόνιμα στην Ελλάδα και μπορεί να εργαστεί`
                                }</div>
                                <div>{
                                `- Όποιος πληρεί τις προϋποθέσεις της υπ’ αριθμ: 41866/24-04-2023 Τροποποίηση της Πρόσκλησης Εκδήλωσης Ενδιαφέροντος προς υποψήφιους/ες Επιμελητές/τριες.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <a href="https://ntantades.gov.gr/pdf/%CE%9D%CF%84%CE%B1%CE%BD%CF%84%CE%AC%CE%B4%CE%B5%CF%82%20%CF%84%CE%B7%CF%82%20%CE%93%CE%B5%CE%B9%CF%84%CE%BF%CE%BD%CE%B9%CE%AC%CF%82%20-%203%CE%B7%20%CE%A4%CF%81%CE%BF%CF%80%CE%BF%CF%80%CE%BF%CE%AF%CE%B7%CF%83%CE%B7%20%CE%A0%CF%81%CF%8C%CF%83%CE%BA%CE%BB%CE%B7%CF%83%CE%B7%CF%82%20%CF%80%CF%81%CE%BF%CF%82%20%CE%A5%CF%80%CE%BF%CF%88%CE%AE%CF%86%CE%B9%CE%BF%CF%85%CF%82-%CE%B5%CF%82%20%CE%95%CF%80%CE%B9%CE%BC%CE%B5%CE%BB%CE%B7%CF%84%CE%AD%CF%82-%CF%84%CF%81%CE%B9%CE%B5%CF%82%20-%20%CE%9F%CE%BA%CF%84%CF%8E%CE%B2%CF%81%CE%B9%CE%BF%CF%82%202024.pdf" style={{fontWeight: 'bold'}}> Πρόσκληση Επαγγελματιών </a> <br/>
                    <BackButton/>
                    <button className="SearchProfessionalButton" onClick={handleClick2}>
                        Αίτηση
                    </button>
                </div>
            </div>
        </div>
    )
}