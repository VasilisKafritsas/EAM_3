import Header from "../Header/Header"
import Box from '../../BlueBox';
import { useNavigate } from 'react-router-dom';
import { useState } from "react";

export default function TermsAcceptanceProfessional () {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/other_info_professional');
    }

    const [isChecked, setIsChecked] = useState(false);
    const [error, setError] = useState(false);

    function handleClick() {
        if (!isChecked) {
            setError(true);
        } else {
            setError(false);
            navigate('/ad_professional');
        }
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '40px', marginTop: '24px'}}>
                    
                    <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', textDecoration: 'underline'}}>Αποδοχή και Οριστική Υποβολή</div>
                    <div style={{ marginTop: '30px' }}>
                    <div style={{ fontSize: '16px', lineHeight: '1.6', textAlign: 'left' }}>
                        <strong>ΥΠΕΥΘΥΝΗ ΔΗΛΩΣΗ</strong><br />
                        Με βάση το άρθρο 8 του Ν. 1599/1986, δηλώνω υπεύθυνα ότι:<br />
                        <ul>
                            <li>Ακρίβεια Δεδομένων:</li>
                            Όλα τα στοιχεία που έχω δηλώσει στην αίτηση μου είναι ακριβή και αληθή.
                            <div style={{ height: '20px' }}></div>
                            <li>Νομική Κατάσταση: 
                                <ul>
                                    <li>Δεν εκκρεμεί σε βάρος μου μήνυση ή έγκληση ενώπιον αρμόδιας αρχής.</li>
                                    <li>Δεν διώκομαι ως φυγόδικος ή φυγόποινος.</li>
                                    <li>Δεν έχω καταδικαστεί για:</li>
                                    <div>{`- Kακούργημα.`}</div>
                                    <div>{`- Αδικήματα κατά ανηλίκων.`}</div>
                                    <div>{`- Αδικήματα κατά της σωματικής ακεραιότητας, προσωπικής ελευθερίας ή γενετήσιας ελευθερίας.`}</div>
                                    <div>{`- Ενδοοικογενειακής βίας.`}</div>
                                    <div>{`- Αδικήματα σε σχέση με ναρκωτικά ή εμπορία οργάνων.`}</div>
                                </ul>
                                <div style={{ height: '20px' }}></div>
                            </li>
                            <li>Υποχρέωση Ενημέρωσης:</li>
                            Δεσμεύομαι να δηλώσω οποιαδήποτε μεταβολή στα στοιχεία μου που καταχωρήθηκαν στο Μητρώο Επιμελητών εντός 10 ημερών από την επέλευση της μεταβολής.
                            <div style={{ height: '20px' }}></div>
                            <li>Δικαστική Κατάσταση:</li>
                            Δεν τελώ υπό καθεστώς δικαστικής συμπαράστασης.
                            <div style={{ height: '20px' }}></div>
                            <li>Κατάσταση Γονικής Μέριμνας (αν ισχύει):</li>
                            Δεν έχω εκπέσει της γονικής μέριμνας και δεν έχω χάσει το δικαίωμα άσκησης γονικής μέριμνας του/των παιδιού/ών μου.
                        </ul>
                            Η δήλωση αυτή αποτελεί νόμιμο έγγραφο σύμφωνα με τον Ν. 1599/1986.
                        </div>
                        <div style={{ marginTop: '20px', textAlign: 'left' }}>
                            <input
                                type="checkbox"
                                id="accept"
                                name="accept"
                                checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)}
                            />
                            <label htmlFor="accept" style={{ marginLeft: '8px' }}>Αποδοχή</label>
                        </div>
                    </div>

                    {error && (
                        <div style={{ color: 'red', marginTop: '8px', textAlign: 'left' }}>
                            Παρακαλώ αποδεχθείτε τους όρους.
                        </div>
                    )}

                    <div style={{ gap: '10px', marginTop: '20px', textAlign: 'left' }}>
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
                                }}
                            onClick={handleClickBack}
                            >
                            Πίσω
                        </button>
                        <button className="SearchProfessionalButton" onClick={handleClick} style={{marginBottom: '30px'}}>
                            Υποβολή
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}