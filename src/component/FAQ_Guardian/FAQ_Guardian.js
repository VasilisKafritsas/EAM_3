import React from "react";
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import BackButton from "../../BackButton";
import { Button, Collapse, Box} from "@mui/material";

export default function FAQGuardian() {
    const [checked1, setChecked1] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);
    const [checked4, setChecked4] = React.useState(false);
    const [checked5, setChecked5] = React.useState(false);
    const [checked6, setChecked6] = React.useState(false);
    const [checked7, setChecked7] = React.useState(false);
    const [checked8, setChecked8] = React.useState(false);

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

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Συχνές Ερωτήσεις Κηδεμόνων</div>
                    <Button
                        onClick={handleClick1}
                        checked1={checked1}
                        variant="outlined"
                        color='black'
                        style={{marginTop: '20px', fontWeight: 'bold', width: '850px', textTransform: 'none', textAlign: 'left'}}
                    > 
                        {"Ποιο είναι το ποσό του κουπονιού «voucher» που καλύπτει το πρόγραμμα;"}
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
                                    `Το ποσό του «voucher» ανέρχεται μηνιαίως στα:`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                    `α) 500 €: εφόσον εργάζεστε με καθεστώς πλήρους απασχόλησης ή είστε ελεύθερος επαγγελματίας ή αυτοαπασχολούμενη/ος`
                                }</div>
                                <div style={{marginLeft: '20px'}}>{
                                `β) 300 €: εφόσον εργάζεστε με καθεστώς μερικής απασχόλησης ή εκ περιτροπής απασχόλησης ή είστε εγγεγραμμένη ως άνεργη στο μητρώο ανεργίας της Δ.ΥΠ.Α. (η ανεργία αφορά μόνο στη μητέρα που υποβάλλει αίτηση) ή λαμβάνετε, μέσω άλλης δράσης voucher για συμμετοχή σε βρεφονηπιακούς σταθμούς ή αντίστοιχες δομές`
                                }</div>
                                <div style={{backgroundColor: '#ffc4c4', border: '1px solid #ff3d3d', borderRadius: '8px', padding: '5px', marginTop: '5px', fontWeight: 'bold'}}>{
                                    `Στην περίπτωση που είστε εγγεγραμμένη ως άνεργη στο Μητρώο Ανεργίας της Δ.ΥΠ.Α., η διάρκεια χορήγησης του «voucher» δεν μπορεί να υπερβαίνει τους τρεις (3) μήνες, με δικαίωμα χρήσης «voucher» για άλλους τρείς (3) μήνες σε περίπτωση ανανέωσης του δελτίου ανεργίας.`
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
                        {"Πώς θα ενημερωθώ για την αξιολόγηση της αίτησής μου;"}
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
                                    `Μετά την υποβολή της αίτησής σας, γίνεται έλεγχος των υποβληθέντων στοιχείων και δικαιολογητικών για τυχόν αναντιστοιχίες, ελλείψεις ή ασυμβατότητες. Σε σύντομο χρονικό διάστημα μετά την ολοκλήρωση του ελέγχου, θα ενημερωθείτε με σχετικό e-mail για την εξέλιξη της αίτησής σας.`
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
                        <Collapse in={checked3}>
                        {
                            <div style={{border: '1px solid black', borderRadius: '3px', padding: '10px', paddingTop: '5px'}}> 
                                <div>{
                                    `Ναι. Αν κατά τον έλεγχο της αίτησής σας διαπιστωθούν αναντιστοιχίες, ελλείψεις ή ασυμβατότητες, θα ενημερωθείτε με e-mail για τις απαιτούμενες διορθώσεις. Στη συνέχεια, θα επανυποβάλετε την αίτηση και θα ενημερωθείτε με e-mail για την επιτυχή διόρθωσή της.`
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
                        {"Μπορώ να κάνω αλλαγή στα δηλωθέντα στοιχεία της αίτησής μου εφόσον την έχω υποβάλει;"}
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
                                <div>{
                                    `Ναι, σε όλη τη διάρκεια της πιλοτικής εφαρμογής της Δράσης, διατηρείτε δικαίωμα πρόσβασης στα προσωπικά σας δεδομένα και τα υποβληθέντα δικαιολογητικά, με σκοπό τη διόρθωση ή την επικαιροποίησή τους μέσω του προσωπικού σας προφίλ.`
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
                        {"Πώς ενεργοποιώ το κουπόνι «voucher»;"}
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
                                    `Με την υπογραφή του συμφωνητικού ενεργοποιείται το κουπόνι voucher.`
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
                        {"Με ποιο τρόπο θα καταβάλλεται το ποσό του κουπονιού «voucher»;"}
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
                                    `Κάθε μήνα πιστοποιείτε την συμπλήρωση εργασίας του επιμελητή και του αποστέλλετε το κουπόνι με το πάτημα ενός κουμπιού.`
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
                        {"Ποιοι είναι οι Δήμοι της πιλοτικής εφαρμογής της Δράσης;"}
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