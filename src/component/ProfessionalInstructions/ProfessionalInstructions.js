import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";

export default function ProfessionalInstructions () {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);
    const [checked4, setChecked4] = React.useState(false);
    const [checked5, setChecked5] = React.useState(false);
    const [checked6, setChecked6] = React.useState(false);
    const [checked7, setChecked7] = React.useState(false);
    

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
    const handleClick6 = () => {
        setChecked6((prev) => !prev);
    };
    const handleClick7 = () => {
        setChecked7((prev) => !prev);
    };

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Οδηγίες εγγραφής στο Μητρώο Επαγγελματιών</div>
                    <Button
                        onClick={handleClick1}
                        checked={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none'}}
                    > 
                        {"Γενικές οδηγίες και πληροφορίες"}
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
                                `- Υποβολή Αίτησης για την πιστοποίηση.`
                                }</div>
                                <div>{
                                `- Απαιτήσεις:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{`• Ταυτοποίηση χρήστη`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Υποβολή προσωπικών στοιχείων επικοινωνίας`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Κατάθεση πιστοποιητικών: `}</div>
                                <div style={{marginLeft: '40px'}}>{`- Ακαδημαϊκές γνώσεις `}</div>
                                <div style={{marginLeft: '40px'}}>{`- Πρώτες βοήθειες`}</div>
                                <div style={{marginLeft: '40px'}}>{`- Υγεία`}</div>
                                <div style={{marginLeft: '20px'}}>{
                                `• Δήλωση διαθεσιμότητας για υπηρεσίες`
                                }</div>
                                <div>{
                                `- Η εγγραφή μπορεί να μην ολοκληρωθεί αυθημερόν. Η αίτηση θα παραμείνει υπό επεξεργασία.`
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
                        {"Καθήκοντα Επαγγελματία"}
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
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `- Φροντίζετε βρέφη & νήπια (2 μηνών - 2,5 ετών) με παροχή υπηρεσιών σε μία οικογένεια κάθε φορά.`
                                }</div>
                                <div>{
                                    `- Στο σπίτι του παιδιού ή του επιμελητή/τριας, κατόπιν συνεννόησης.`
                                }</div>
                                <div>{
                                `- Ημέρες & ώρες σύμφωνα με τη δηλωμένη διαθεσιμότητα, σε συνεννόηση με τον γονέα.`
                                }</div>
                                <div>{
                                `- Δυνατότητα ανάρτησης:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{`• Πρόσφατης φωτογραφίας`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Βιογραφικού σημειώματος`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Περιγραφής λίγων λόγων για τον εαυτό σας`}</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick3}
                        checked3={checked3}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Συνεργασία με γονείς"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 'auto',
                        },
                        }}
                    >
                        <Collapse in={checked3}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `- Προσωπική επαφή με τον γονέα και συζήτηση για: `
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `• Ημέρες & ώρες φροντίδας`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                `• Καθημερινό πρόγραμμα`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                `• Διάρκεια συνεργασίας`
                                }</div>
                                <div>{
                                `- Υπογραφή συμφωνητικού ηλεκτρονικά μέσω της πλατφόρμας (μπορεί να βρίσκεται σε ισχύ μόνο ένα τη φορά).`
                                }</div>
                                <div>{
                                `- Πληρωμή στο τέλος κάθε μήνα με κουπόνι (voucher).`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick4}
                        checked4={checked4}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Παροχή φροντίδας στο χώρο σας"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: 'auto',
                        },
                        }}
                    >
                        <Collapse in={checked4}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `- Δήλωση:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `• Αριθμός ενήλικων ατόμων που διαμένουν μόνιμα`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                `• Σχέση τους με εσάς.`
                                }</div>
                                <div>{
                                `- Ο γονέας πρέπει να επισκεφθεί τον χώρο σας πριν συμφωνήσει`
                                }</div>
                                <div>{
                                `- Ο χώρος παραμένει προσωπικός και δεν θεωρείται επαγγελματικός`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick5}
                        checked4={checked5}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Απαραίτητα πιστοποιητικά"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '850px',
                        },
                        }}
                    >
                        <Collapse in={checked5}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `- Για Έλληνες πολίτες:  `
                                }</div>
                                <div style={{marginLeft: '20px'}}>{`• Τίτλος σπουδών`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Πιστοποιητικό πρώτων βοηθειών`}</div>
                                <div style={{marginLeft: '20px'}}>{` • Πιστοποιητικά υγείας τελευταίου τριμήνου από παθολόγο, δερματολόγο και ψυχίατρο δημόσιας δομής`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Αντίγραφο ποινικού μητρώου γενικής χρήσης`}</div>
                                <div>{
                                `- Για Πολίτες Ε.Ε., Τρίτων Χωρών, Ομογενείς ή Δικαιούχους Διεθνούς Προστασίας, όλα τα παραπάνω και:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{`• Δελτίο ταυτότητας Ε.Ε. ή διαβατήριο σε ισχύ`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Αναγνωρισμένο πιστοποιητικό ελληνομάθειας επιπέδου Β1 (αν δεν είστε απόφοιτος  ελληνικής εκπαίδευσης).`}</div>
                                <div style={{marginLeft: '20px'}}>{`• Βεβαίωση εγγραφής ή βεβαίωση μόνιμης διαμονής (ΠΔ 106/2007) ή:`}</div>
                                <div style={{marginLeft: '40px'}}>{`- Άδεια διαμονής ή βεβαίωση για την αίτηση χορήγησης άδειας διαμονής που  παρέχει δικαίωμα για εργασία`}</div>
                                <div style={{marginLeft: '40px'}}>{`- Ειδικό Δελτίο Ταυτότητας Ομογενούς (ΕΔΤΟ)`}</div>
                                <div style={{marginLeft: '40px'}}>{`- Άδεια διαμονής ενιαίου τύπου`}</div>
                                <div style={{backgroundColor: '#ffc4c4', border: '1px solid #ff3d3d', borderRadius: '8px', padding: '5px', marginTop: '5px', fontWeight: 'bold'}}>{
                                    `Όλα τα ξενόγλωσσα έγγραφα απαιτούνται μεταφρασμένα και επικυρωμένα σύμφωνα με τα όσα προβλέπει ο νόμος.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick6}
                        checked6={checked6}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Τι να έχετε προετοιμάσει"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '850px',
                        },
                        }}
                    >
                        <Collapse in={checked6}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `- Τους προσωπικούς σας κωδικούς πρόσβασης στην εφαρμογή Τaxisnet για πρόσβαση στο σύστημα`
                                }</div>
                                <div>{
                                `- Σκαναρισμένα τα απαραίτητα δικαιολογητικά/πιστοποιητικά που αναφέρονται παραπάνω`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick7}
                        checked6={checked7}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Βήματα αίτησης/εγγραφής"}
                    </Button>
                    <Box
                        sx={{
                        '& > :not(style)': {
                            display: 'flex',
                            justifyContent: 'space-around',
                            width: '850px',
                        },
                        }}
                    >
                        <Collapse in={checked7}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{`1. Διαβάστε προσεκτικά τις προδιαγραφές συμμετοχής`}</div>
                                <div>{`2. Συνδεθείτε στην υπηρεσία με τους κωδικούς Taxisnet`}</div>
                                <div>{`3. Συμπληρώστε τη φόρμα βασικών και λοιπών στοιχείων (ελέγξτε αν τα στοιχεία που είναι ήδη συμπληρωμένα είναι σωστά)`}</div>
                                <div>{`4. Υποβάλετε την αίτηση και θα λάβετε Αριθμό Μητρώου σε σχετικό μέιλ`}</div>
                                <div>{`5. Συμπληρώστε τη φόρμα της αγγελίας σας`}</div>
                                <div>{`6. Μεταβείτε στο Προφίλ σας για να επεξεργαστείτε πληροφορίας και να παρακολουθείτε τις ειδοποιήσεις σας`}</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}