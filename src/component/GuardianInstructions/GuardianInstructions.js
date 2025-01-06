import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";

export default function GuardianInstructions () {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);

    const handleClick1 = () => {
        setChecked1((prev) => !prev);
    };

    const handleClick2 = () => {
        setChecked2((prev) => !prev);
    };

    const handleClick3 = () => {
        setChecked3((prev) => !prev);
    };

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Οδηγίες εγγραφής στην υπηρεσία για Κηδεμόνες</div>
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
                                `- Επιλογή Επαγγελματία: Μπορείτε να αναζητήσετε επαγγελματίες που καλύπτουν τις ανάγκες  σας. Προσφέρεται δυνατότητα προβολής βιογραφικών, φωτογραφιών, και αγγελιών.`
                                }</div>
                                <div>{
                                `- Φροντίδα: Αφορά βρέφη και νήπια ηλικίας 2 μηνών έως 2,5 ετών. Παρέχεται είτε στον χώρο σας είτε στον χώρο του         
επαγγελματία, κατόπιν συνεννόησης.`
                                }</div>
                                <div>{
                                `- Διαθεσιμότητα: Οι υπηρεσίες προσφέρονται στις ημέρες και ώρες που δηλώνει ο επαγγελματίας.`
                                }</div>
                                <div>{
                                `- Πιστοποίηση Επαγγελματιών: Όλοι οι εγγεγραμμένοι επαγγελματίες είναι πιστοποιημένοι με βάση αυστηρές προδιαγραφές:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{'• Ακαδημαϊκά προσόντα.'}</div>
                                <div style={{marginLeft: '20px'}}>{'• Πρώτες βοήθειες'}</div>
                                <div style={{marginLeft: '20px'}}>{'• Πιστοποιητικά υγείας'}</div>
                                <div style={{marginLeft: '20px'}}>{'• Καθαρό ποινικό μητρώο'}</div>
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
                        {"Συνεργασία με επαγγελματίες"}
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
                                    `- Αρχική Επαφή: Μπορείτε να επικοινωνήσετε με τον επαγγελματία που σας ενδιαφέρει μέσω της πλατφόρμας. Καθορίστε  μαζί ημέρες, ώρες φροντίδας, πρόγραμμα καθημερινής ρουτίνας και διάρκεια συνεργασίας.`
                                }</div>
                                <div>{
                                    `- Αξιολόγηση Χώρου: Αν η φροντίδα παρέχεται στο σπίτι του επαγγελματία, επισκεφθείτε τον χώρο του  για να 
 βεβαιωθείτε ότι είναι κατάλληλος για το παιδί σας.`
                                }</div>
                                <div>{
                                `- Η συμφωνία σας με τον επαγγελματία ολοκληρώνεται ηλεκτρονικά μέσα στην πλατφόρμα, με την υπογραφή ηλεκτρονικού συμφωνητικού με ένα κουμπί. Μπορεί να βρίσκεται σε ισχύ μόνο ένα συμφωνητικό.`
                                }</div>
                                <div>{
                                `- Οι πληρωμές πραγματοποιούνται στο τέλος κάθε μήνα μέσω κουπονιού (voucher).`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick3}
                        checked2={checked2}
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
                            width: 'auto',
                        },
                        }}
                    >
                        <Collapse in={checked3}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `1. Διαβάστε προσεκτικά τις προδιαγραφές συμμετοχής`
                                }</div>
                                <div>{
                                    `2. Συμπληρώστε τη φόρμα αναζήτησης επαγγελματία και ελέγξτε τα αποτελέσματα`
                                }</div>
                                <div>{
                                `3. Συνδεθείτε στην υπηρεσία με τους κωδικούς Taxisnet`
                                }</div>
                                <div>{
                                `4. Συμπληρώστε τη φόρμα βασικών στοιχείων (ελέγξτε αν τα στοιχεία που είναι ήδη συμπληρωμένα είναι σωστά)`
                                }</div>
                                <div>{
                                `5. Υποβάλετε την αίτηση και θα λάβετε επιβεβαίωση σε σχετικό μέιλ`
                                }</div>
                                <div>{
                                `6. Ανοίξτε τις αγγελίες των επαγγελματιών και δηλώστε ενδιαφέρον`
                                }</div>
                                <div>{
                                `7. Μεταβείτε στο Προφίλ σας για να επεξεργαστείτε πληροφορίας και να παρακολουθείτε τις ειδοποιήσεις σας`
                                }</div>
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