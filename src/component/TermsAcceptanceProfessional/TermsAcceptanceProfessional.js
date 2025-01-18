import Header from "../Header/Header"
import Box from '../../BlueBox';
import { useNavigate } from 'react-router-dom';

export default function TermsAcceptanceProfessional () {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/other_info_professional');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '40px', marginTop: '24px'}}>
                    
                    <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', textDecoration: 'underline'}}>Αποδοχή και Οριστική Υποβολή</div>
                    <div style={{fontSize: '18px', textAlign: 'left', marginTop: '18px'}}>ΥΠΕΥΘΥΝΗ ΔΗΛΩΣΗ</div>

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
                                cursor: 'pointer'
                                }}
                            onClick={handleClickBack}
                            >
                            Πίσω
                        </button>
                        <button className="SearchProfessionalButton" onClick={''}>
                            Υποβολή
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}