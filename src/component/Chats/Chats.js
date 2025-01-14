import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { useNavigate } from 'react-router-dom';

export default function Chats() {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/profile_guardian');
    }

    function handleClickOpenContract() {
        navigate('/contract_signature');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}> 
                <BlueBox/>  
                <div style={{display: 'flex', flexDirection: 'column'}}> 
                <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', marginLeft: '40px', marginTop: '24px', marginBottom: '24px'}}>Συνομιλίες</div>
                    <button className="contract" style={{textAlign: 'left', fontWeight: 'bold', display: 'flex', alignItems: 'center'}} onClick={handleClickOpenContract}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>
                                Θεόδωρος Τρέκκας
                                <div style={{ fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>Ενδιαφέρομαι</div>
                            </div>
                            <div style={{
                                width: '50px',
                                height: '50px',
                                backgroundColor: '#0072dd',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginLeft: '80px'
                            }}>
                                1
                            </div>
                    </button>
                    <button className="contract" style={{textAlign: 'left', fontWeight: 'bold', display: 'flex', alignItems: 'center'}} onClick={handleClickOpenContract}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>
                                Mairy Bains
                                <div style={{ fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>Thank you very much dear, I wi...</div>
                            </div>
                            <div style={{
                                width: '50px',
                                height: '50px',
                                backgroundColor: '#0072dd',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginLeft: '85px'
                            }}>
                                1
                            </div>
                    </button>
                    <button className="contract" style={{textAlign: 'left'}}>
                        Θάλεια Τοφάλη
                        <div style={{fontSize: '14px', marginTop: '8px'}}>Ναι μου απεστάλη, ευχαριστώ πο...</div>
                    </button>
                    <button className="contract" style={{textAlign: 'left'}}>
                        Αφροδίτη Καπετανάκη
                        <div style={{fontSize: '14px', marginTop: '8px'}}>Δεν πειράζει, μην σας αγχώνει...</div>
                    </button>
                    <button className="contract" style={{textAlign: 'left'}}>
                        Σωτήρης Γκούλιας
                        <div style={{fontSize: '14px', marginTop: '8px'}}>Ναι θα της τα πω</div>
                    </button>
                    <button className="contract" style={{textAlign: 'left'}}>
                        Αναστασία Μαυρίκου
                        <div style={{fontSize: '14px', marginTop: '8px'}}>Χάρηκα πολυ, καλή συνέχεια</div>
                    </button>
                    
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
    )
}