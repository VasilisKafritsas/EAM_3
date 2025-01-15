import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";
import './GuardianSpecifications.css';
import { useNavigate } from 'react-router-dom';

export default function GuardianSpecifications() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);

    const navigate = useNavigate();

    const handleClick1 = () => {
        setChecked1((prev) => !prev);
    };

    const handleClick2 = () => {
        setChecked2((prev) => !prev);
    };

    function handleClick3() {
        navigate('/search_professional');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Προδιαγραφές Κηδεμόνων</div>
                    <Button
                        onClick={handleClick1}
                        checked={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none'}}
                    > 
                        {"Ποιός μπορεί να συμμετέχει στην πλατφόρμα;"}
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
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                `α) μητέρες φυσικές, θετές ή ανάδοχες, με βρέφος ή νήπιο, που εργάζονται είτε στο δημόσιο είτε στον ιδιωτικό      
                                    τομέα, με οποιαδήποτε μορφή απασχόλησης, συμπεριλαμβανομένων και των αυτοαπασχολούμενων και ελεύθερων   
                                    επαγγελματιών`
                                }</div>
                                <div>{
                                `β) μητέρες φυσικές, θετές ή ανάδοχες, με βρέφος ή νήπιο, που είναι εγγεγραμμένες στα μητρώα της Δ.ΥΠ.Α. (πρώην 
                                    ΟΑΕΔ) ως άνεργες`
                                }</div>
                                <div>{
                                `γ) πατέρες φυσικοί, θετοί ή ανάδοχοι, που ασκούν την αποκλειστική γονική μέριμνα βρέφους ή νηπίου και εργάζονται 
                                    είτε στο  δημόσιο είτε στον ιδιωτικό τομέα με οποιαδήποτε μορφή απασχόλησης, συμπεριλαμβανομένων και των 
                                    αυτοαπασχολούμενων και ελεύθερων επαγγελματιών`
                                }</div>
                                <div>{
                                `δ) κάθε πρόσωπο στο οποίο έχει ανατεθεί, με δικαστική απόφαση ή εισαγγελική διάταξη, η αποκλειστική επιμέλεια 
                                    βρέφους ή νηπίου, που εργάζεται είτε στο δημόσιο είτε στον ιδιωτικό τομέα, με οποιαδήποτε μορφή απασχόλησης, 
                                    συμπεριλαμβανομένων και των αυτοαπασχολούμενων και ελεύθερων επαγγελματιών.`
                                }</div>
                                <div style={{backgroundColor: '#ffc4c4', border: '1px solid #ff3d3d', borderRadius: '8px', padding: '5px', marginTop: '10px', fontWeight: 'bold'}}>{
                                    `Oι συνταξιούχοι δεν δύναται να είναι δικαιούχοι της Δράσης καθώς δεν εμπίπτουν στις παραπάνω κατηγορίες!`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick2}
                        checked2={checked2}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ποιός δικαιούται κουπόνι voucher;"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 850,
                            marginBottom: 2,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `α) Το ετήσιο ατομικό εισόδημά σας να μην υπερβαίνει το ποσό των 24.000€ για το φορολογικό έτος 2022
                                        (για εισοδήματα που αποκτήθηκαν από 01/01/2022 έως 31/12/2022). `
                                }</div>
                                <div>{
                                    `β) Να είστε εργαζόμενη/ος ή άνεργη εγγεγραμμένη στα μητρώα της ΔΥΠΑ`
                                }</div>
                                <div style={{backgroundColor: '#ffc4c4', border: '1px solid #ff3d3d', borderRadius: '8px', padding: '5px', marginTop: '5px', fontWeight: 'bold'}}>{
                                    `Η ανεργία αφορά μόνο στη μητέρα που υποβάλλει αίτηση!`
                                }</div>
                                <div>{
                                `γ) Να μην τελείτε υπό καθεστώς άδειας μητρότητας ή άδειας πατρότητας ή άδειας ανατροφής τέκνου ή γονικής 
                                    άδειας ή ειδικής παροχής προστασίας μητρότητας ή να μην έχετε 
                                    διακόψει ή αναστείλει την επαγγελματική σας δραστηριότητα. `
                                }</div>
                                <div>{
                                `δ) Να έχετε ανήλικο παιδί δύο (2) μηνών έως δύο (2) ετών και έξι (6) μηνών.`
                                }</div>
                                <div>{
                                `ε) Η διεύθυνση διαμονής σας να είναι εντός των Δήμων που συμμετέχουν στην Πιλοτική εφαρμογή της Δράσης.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <a href="https://ntantades.gov.gr/pdf/%CE%9D%CF%84%CE%B1%CE%BD%CF%84%CE%AC%CE%B4%CE%B5%CF%82%20%CF%84%CE%B7%CF%82%20%CE%93%CE%B5%CE%B9%CF%84%CE%BF%CE%BD%CE%B9%CE%AC%CF%82%20-%20%CE%A4%CF%81%CE%BF%CF%80%CE%BF%CF%80%CE%BF%CE%AF%CE%B7%CF%83%CE%B7%20%CE%A0%CF%81%CF%8C%CF%83%CE%BA%CE%BB%CE%B7%CF%83%CE%B7%CF%82%20%CF%80%CF%81%CE%BF%CF%82%20%CE%A9%CF%86%CE%B5%CE%BB%CE%BF%CF%8D%CE%BC%CE%B5%CE%BD%CE%BF%CF%85%CF%82-%CE%B5%CF%82%20-%20%CE%9F%CE%BA%CF%84%CF%8E%CE%B2%CF%81%CE%B9%CE%BF%CF%82%202024.pdf" style={{fontWeight: 'bold'}}> Πρόσκληση Κηδεμόνων </a><br/>
                    
                    <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', marginTop: '20px' }}>
                        <BackButton />
                        <button className="SearchProfessionalButton" onClick={handleClick3}>
                            Αναζήτηση Επαγγελματία
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}