import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";
import './GuardianSpecifications.css';

export default function GuardianSpecifications() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);

    const handleClick1 = () => {
        setChecked1((prev) => !prev);
    };

    const handleClick2 = () => {
        setChecked2((prev) => !prev);
    };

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
                            height: 120,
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
                        style={{marginTop: '20px', fontWeight: 'bold', width: '800px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ποιός δικαιούται κουπόνι voucher;"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            height: 120,
                            width: 800,
                        },
                        }}
                    >
                        <Collapse in={checked2}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div style={{marginBottom: '5px'}}>{
                                    `α) Το ετήσιο ατομικό εισόδημά σας να μην υπερβαίνει το ποσό των 24.000€ για το φορολογικό έτος 2022
                                        (για εισοδήματα που αποκτήθηκαν από 01/01/2022 έως 31/12/2022). `
                                }</div>
                                <div>{
                                    `β) Να είστε εργαζόμενη/ος ή άνεργη εγγεγραμμένη στα μητρώα της ΔΥΠΑ`
                                }</div>
                                <div style={{backgroundColor: '#ffc4c4', border: '1px solid #ff3d3d', borderRadius: '8px', padding: '5px', marginTop: '5px', marginBottom: '5px', fontWeight: 'bold'}}>{
                                    `Η ανεργία αφορά μόνο στη μητέρα που υποβάλλει αίτηση!`
                                }</div>
                                <div style={{marginBottom: '5px'}}>{
                                `γ) Να μην τελείτε υπό καθεστώς άδειας μητρότητας ή άδειας πατρότητας ή άδειας ανατροφής τέκνου ή γονικής 
                                    άδειας ή ειδικής παροχής προστασίας μητρότητας ή να μην έχετε 
                                    διακόψει ή αναστείλει την επαγγελματική σας δραστηριότητα. `
                                }</div>
                                <div style={{marginBottom: '5px'}}>{
                                `δ) Να έχετε ανήλικο παιδί δύο (2) μηνών έως δύο (2) ετών και έξι (6) μηνών.`
                                }</div>
                                <div>{
                                `ε) Η διεύθυνση διαμονής σας να είναι εντός των Δήμων που συμμετέχουν στην Πιλοτική εφαρμογή της Δράσης.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <BackButton/>
                    <button className="SearchProfessionalButton">
                        Αναζήτηση
                    </button>
                </div>
            </div>
        </div>
    )
}