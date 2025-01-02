import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";

export default function FAQProfessional() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);
    const [checked4, setChecked4] = React.useState(false);
    const [checked5, setChecked5] = React.useState(false);
    const [checked6, setChecked6] = React.useState(false);
    const [checked7, setChecked7] = React.useState(false);
    const [checked8, setChecked8] = React.useState(false);
    const [checked9, setChecked9] = React.useState(false);
    const [checked10, setChecked10] = React.useState(false);
    const [checked11, setChecked11] = React.useState(false);
    const [checked12, setChecked12] = React.useState(false);
    const [checked13, setChecked13] = React.useState(false);
    const [checked14, setChecked14] = React.useState(false);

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
    const handleClick8 = () => {
        setChecked8((prev) => !prev);
    };
    const handleClick9 = () => {
        setChecked9((prev) => !prev);
    };
    const handleClick10 = () => {
        setChecked10((prev) => !prev);
    };
    const handleClick11 = () => {
        setChecked11((prev) => !prev);
    };
    const handleClick12 = () => {
        setChecked12((prev) => !prev);
    };
    const handleClick13 = () => {
        setChecked13((prev) => !prev);
    };
    const handleClick14 = () => {
        setChecked14((prev) => !prev);
    };

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Συχνές Ερωτήσεις Νταντάδων</div>
                    <Button
                        onClick={handleClick1}
                        checked1={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ο τόπος διαμονής μου αποτελεί προϋπόθεση για την εγγραφή μου στο Μητρώο Επαγγελματιών;"}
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
                        <Collapse in={checked1}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Όχι, δεν αποτελεί προϋπόθεση. Όμως, η πιλοτική εφαρμογή της Δράσης θα εφαρμοστεί σε συγκεκριμένους Δήμους της χώρας και επομένως οι υπηρεσίες σας θα παρέχονται στις περιοχές αυτές.`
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
                        {"Δεν κατέχω κάποιον τίτλο σπουδών από τους αναφερόμενους στην Πρόσκληση για την εγγραφή μου στο μητρώο επαγγελματιών. Μπορώ να υποβάλω αίτηση;"}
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
                        <Collapse in={checked2}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Ναι, μπορείτε να υποβάλετε αίτηση, καθώς έχετε τη δυνατότητα να ολοκληρώσετε το ασύγχρονο πρόγραμμα εκπαίδευσης, υπό την προϋπόθεση ότι κατέχετε τίτλο σπουδών τουλάχιστον υποχρεωτικής εκπαίδευσης (μέχρι Γ’ Γυμνασίου).`
                                }</div>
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
                        {"Πώς μπορώ να παρακολουθήσω το ασύγχρονο πρόγραμμα εκπαίδευσης;"}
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
                        <Collapse in={checked3}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div style={{fontWeight: 'bold'}}>{
                                    `Θα ακολουθήσετε τα κάτωθι βήματα:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `1) Θα συνδεθείτε στην υπηρεσία`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `2) Στην φόρμα των λοιπών στοιχείων θα επιλέξετε το Διαδικτυακό Μάθημα Επαγγελματιών Νταντάδων ώστε να εισέλθετε στο ασύγχρονο πρόγραμμα εκπαίδευσης.`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `3) Θα μελετήσετε το εκπαιδευτικό υλικό και θα μεταβείτε στην αξιολόγηση (30 ερωτήσεις πολλαπλής επιλογής και σωστό/λάθος σε 45 λεπτά). Η αξιολόγηση γίνεται αυτόματα και θεωρείστε επιτυχών/ούσα αν απαντήσετε σωστά στο 70% και άνω. Αν αποτύχετε μπορείτε να δοκιμάσετε σε 1 εβδομάδα (μέχρι 2 προσπάθειες).`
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
                        {"Ολοκλήρωσα επιτυχώς το ασύγχρονο πρόγραμμα εκπαίδευσης αλλά δεν έλαβα κάποια βεβαίωση ώστε να την επισυνάψω στην αίτησή μου. Τι θα πρέπει να κάνω;"}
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
                        <Collapse in={checked4}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div style={{fontWeight: 'bold'}}>{
                                    `Στην παρούσα φάση δεν χορηγείται βεβαίωση. Εφόσον ολοκληρώσατε επιτυχώς το ασύγχρονο πρόγραμμα εκπαίδευσης θα πρέπει:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `1) Να εισέλθετε εκ νέου στην αίτησή σας.`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `2) Να μεταβείτε στα λοιπά στοιχεία της αίτησής σας, στο σημείο ΕΚΠΑΙΔΕΥΣΗ ΚΑΙ ΠΙΣΤΟΠΟΙΗΣΕΙΣ.`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `3) Να επιλέξετε το επίπεδο εκπαίδευσής σας και στην ειδικότητα να επιλέξετε Διαδικτυακή εκπαίδευση.`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `4) Να επισυνάψετε σε μορφή pdf οποιονδήποτε τίτλο σπουδών κατέχετε.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick5}
                        checked5={checked5}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Για την εγγραφή μου στο μητρώο επαγγελματιών, θα πρέπει υποχρεωτικά να παρακολουθήσω τη διαδικτυακή εκπαίδευση μέσω της υπηρεσίας ή μπορώ να παρακολουθήσω οποιοδήποτε σεμινάριο για να συμμετέχω στο πρόγραμμα;"}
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
                                    `Εάν δεν κατέχετε τους προβλεπόμενους τίτλους σπουδών, για την εγγραφή σας στο μητρώο, θα πρέπει υποχρεωτικά να παρακολουθήσετε τη διαδικτυακή εκπαίδευση μέσω της υπηρεσίας.`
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
                        {"Εάν η αίτησή μου απορριφθεί, μπορώ να υποβάλλω νέα αίτηση;"}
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
                                    `Ναι, εφόσον εκλείψουν οι λόγοι απόρριψης έτσι ώστε να πληρούνται οι όροι και οι προϋποθέσεις εγγραφής στο Μητρώο Επαγγελματιών.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick7}
                        checked7={checked7}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Τα προσωπικά δεδομένα που περιέχονται στην αίτησή μου προστατεύονται;"}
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
                                <div>{
                                    `Ναι, τα προσωπικά σας δεδομένα προστατεύονται σύμφωνα με το Ν. 4624/2019 (ΦΕΚ 137/Α/2019) «Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, μέτρα εφαρμογής του Κανονισμού (ΕΕ) 2016/679 του Ευρωπαϊκού Κοινοβουλίου και του Συμβουλίου της 27ης Απριλίου 2016 για την προστασία των φυσικών προσώπων έναντι της επεξεργασίας δεδομένων προσωπικού χαρακτήρα και ενσωμάτωση στην εθνική νομοθεσία της Οδηγίας (ΕΕ) 2016/680 του Ευρωπαϊκού Κοινοβουλίου και του Συμβουλίου της 27ης Απριλίου 2016 και άλλες διατάξεις», όπως κάθε φορά ισχύει.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick8}
                        checked8={checked8}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Οι εργαζόμενοι και οι συνταξιούχοι, μπορούν να υποβάλλουν αίτηση εγγραφής στο Μητρώο Επαγγελματιών;"}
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
                        <Collapse in={checked8}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Εργαζόμενοι: Μπορούν, εφόσον το επιτρέπει το ωράριο εργασίας τους και σύμφωνα με την ισχύουσα νομοθεσία.`
                                }</div>
                                <div>{
                                    `Συνταξιούχοι: Μπορούν, εφόσον ακολουθήσουν τα προβλεπόμενα από την ισχύουσα νομοθεσία για την εργασία των συνταξιούχων.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick9}
                        checked9={checked9}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ποιο είναι το ύψος της αμοιβής των επαγγελματιών;"}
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
                        <Collapse in={checked9}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Το κουπόνι voucher καλύπτει πλήρως το ποσό της αμοιβής των επαγγελματιών. Ποσά voucher:`
                                }</div>
                                <div>{
                                    `500€/μήνα: Για γονείς με πλήρη απασχόληση, ελεύθερους επαγγελματίες ή αυτοαπασχολούμενους.`
                                }</div>
                                <div>{
                                    `300€/μήνα: Για γονείς με μερική ή εκ περιτροπής απασχόληση, ανέργους (εγγεγραμμένους στη Δ.ΥΠ.Α.), ή όσους λαμβάνουν ήδη voucher για βρεφονηπιακούς σταθμούς ή αντίστοιχες δομές.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick10}
                        checked10={checked10}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Οι επαγγελματίες, σε ποια ασφάλιση υπάγονται;"}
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
                        <Collapse in={checked10}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Οι Επαγγελματίες υπάγονται στην ασφάλιση του e-ΕΦΚΑ και αμείβονται με κουπόνι voucher από το πρόσωπο με το οποίο συνάπτουν ιδιωτικό συμφωνητικό. Οι ασφαλισμένοι με κουπόνι voucher δικαιούνται τις ίδιες παροχές όπως και οι λοιποί ασφαλισμένοι. `
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick11}
                        checked11={checked11}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Πώς καταβάλλονται τα χρήματα στους Επαγγελματίες;"}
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
                        <Collapse in={checked11}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Κάθε μήνα λαμβάνετε ένα link/QR code μέσω του οποίου μπορείτε να εξαργυρώσετε το κουπόνι voucher. `
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick12}
                        checked12={checked12}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Οι επαγγελματίες, σε πόσα παιδιά επιτρέπεται να παρέχουν τις υπηρεσίες τους στον ίδιο τόπο και χρόνο;"}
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
                        <Collapse in={checked12}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Μέχρι 1 παιδί τη φορά, εφόσον επιτρέπεται η ισχύς ενός συμφωνητικού τη φορά.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick13}
                        checked13={checked13}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Μπορώ να είμαι ταυτόχρονα επαγγελματίας και κηδεμόνας;"}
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
                        <Collapse in={checked13}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Όχι, δεν μπορεί να γίνει χρήση κουπονιού voucher από ωφελούμενο πρόσωπο για να φροντίζει το παιδί του.`
                                }</div>
                            </div>
                        }
                        </Collapse>
                    </Box>
                    <Button
                        onClick={handleClick14}
                        checked14={checked14}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ποιοι είναι οι Δήμοι της πιλοτικής εφαρμογή της Δράσης;"}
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
                        <Collapse in={checked14}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                            <div>{
                                `Οι Δήμοι της πιλοτικής εφαρμογής είναι 62 και είναι οι ακόλουθοι:`
                            }</div>
                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Ανατολικής Μακεδονίας και Θράκης`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`1. Αβδήρων`}</div>
                            <div style={{marginLeft: '20px'}}>{`2. Αλεξανδρούπολης`}</div>
                            <div style={{marginLeft: '20px'}}>{`3. Καβάλας`}</div>
                            <div style={{marginLeft: '20px'}}>{`4. Κομοτηνής`}</div>
                            <div style={{marginLeft: '20px'}}>{`5. Ορεστιάδας`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Αττικής`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`6. Αγίων Αναργύρων`}</div>
                            <div style={{marginLeft: '20px'}}>{`7. Αθηναίων`}</div>
                            <div style={{marginLeft: '20px'}}>{`8. Καλλιθέας`}</div>
                            <div style={{marginLeft: '20px'}}>{`9. Κρωπίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`10. Μάνδρας – Ειδυλλίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`11. Νέας Ιωνίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`12. Παλαιού Φαλήρου`}</div>
                            <div style={{marginLeft: '20px'}}>{`13. Περιστερίου`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Βορείου Αιγαίου`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`14. Ανατολικής Σάμου  `}</div>
                            <div style={{marginLeft: '20px'}}>{`15. Ικαρίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`16. Μυτιλήνης`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Δυτικής Ελλάδας`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`17. Αγρινίου`}</div>
                            <div style={{marginLeft: '20px'}}>{`18. Αμφιλοχίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`19. Πηνειού`}</div>
                            <div style={{marginLeft: '20px'}}>{`20. Πύργου`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Δυτικής Μακεδονίας`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`21. Βοϊου `}</div>
                            <div style={{marginLeft: '20px'}}>{`22. Γρεβενών`}</div>
                            <div style={{marginLeft: '20px'}}>{`23. Εορδαίας`}</div>
                            <div style={{marginLeft: '20px'}}>{`24. Φλώρινας`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Ηπείρου`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`25. Αρταίων `}</div>
                            <div style={{marginLeft: '20px'}}>{`26. Ηγουμενίτσας`}</div>
                            <div style={{marginLeft: '20px'}}>{`27. Ζίτσας`}</div>
                            <div style={{marginLeft: '20px'}}>{`28. Πρέβεζας`}</div>
                            <div style={{marginLeft: '20px'}}>{`29. Σουλίου`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Θεσσαλίας`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`30. Ελασσόνας `}</div>
                            <div style={{marginLeft: '20px'}}>{`31. Καρδίτσας`}</div>
                            <div style={{marginLeft: '20px'}}>{`32. Παλαμά`}</div>
                            <div style={{marginLeft: '20px'}}>{`33. Ρήγα Φεραίου`}</div>
                            <div style={{marginLeft: '20px'}}>{`34. Φαρκαδόνας`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Ιονίων Νήσων`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`35. Αργοστολίου `}</div>
                            <div style={{marginLeft: '20px'}}>{`36. Βόρειας Κέρκυρας`}</div>
                            <div style={{marginLeft: '20px'}}>{`37. Κέρκυρας`}</div>
                            <div style={{marginLeft: '20px'}}>{`38. Λευκάδος`}</div>
                            <div style={{marginLeft: '20px'}}>{`39. Σάμης`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Κεντρικής Μακεδονίας`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`40. Δίου – Ολύμπου `}</div>
                            <div style={{marginLeft: '20px'}}>{`41. Εμμανουήλ Παππά` }</div>
                            <div style={{marginLeft: '20px'}}>{`42. Κορδελιού-Ευόσμου`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Κρήτης`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`43. Αποκορώνου`}</div>
                            <div style={{marginLeft: '20px'}}>{`44. Γόρτυνας` }</div>
                            <div style={{marginLeft: '20px'}}>{`45. Σητείας`}</div>
                            <div style={{marginLeft: '20px'}}>{`46. Χανίων`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Νοτίου Αιγαίου`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`47. Καρπάθου`}</div>
                            <div style={{marginLeft: '20px'}}>{`48. Άνδρου` }</div>
                            <div style={{marginLeft: '20px'}}>{`49. Κω`}</div>
                            <div style={{marginLeft: '20px'}}>{`50. Μυκόνου`}</div>
                            <div style={{marginLeft: '20px'}}>{`51. Νάξου και Μικρών Κυκλάδων`}</div>
                            <div style={{marginLeft: '20px'}}>{`52. Σύρου-Ερμούπολης`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Πελοποννήσου`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`53. Βέλλου-Βόχας`}</div>
                            <div style={{marginLeft: '20px'}}>{`54. Βόρειας Κυνουρίας` }</div>
                            <div style={{marginLeft: '20px'}}>{`55. Ευρώτα`}</div>
                            <div style={{marginLeft: '20px'}}>{`56. Κορινθίων`}</div>
                            <div style={{marginLeft: '20px'}}>{`57. Ναυπλιέων`}</div>
                            <div style={{marginLeft: '20px'}}>{`58. Πύλου-Νέστορος`}</div>

                            <br/>
                            <div style={{fontWeight: 'bold'}}>{
                                `--Στερεάς Ελλάδας`
                            }</div>
                            <div style={{marginLeft: '20px'}}>{`59. Ιστιαίας Αιδηψού`}</div>
                            <div style={{marginLeft: '20px'}}>{`60. Μαντουδίου –Λίμνης –Αγίας Άννας` }</div>
                            <div style={{marginLeft: '20px'}}>{`61. Λεβαδέων`}</div>
                            <div style={{marginLeft: '20px'}}>{`62. Χαλκιδέων`}</div>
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