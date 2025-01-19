import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { useNavigate } from 'react-router-dom';

export default function Payments() {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/profile_guardian');
    }

    function handleClickOpenPayments() {
        navigate('/open_payments');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}> 
                <BlueBox/>  
                <div style={{display: 'flex', flexDirection: 'column'}}> 
                <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', marginLeft: '40px', marginTop: '24px', marginBottom: '24px'}}>Πληρωμές</div>

                    <button className="contract" style={{textAlign: 'left', display: 'flex', alignItems: 'center'}} onClick={handleClickOpenPayments}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>Mairy Bains</div> 
                    </button>

                    <button className="contract" style={{textAlign: 'left', display: 'flex', alignItems: 'center'}} onClick={''}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>Θάλεια Τοφάλη</div> 
                    </button>

                    <button className="contract" style={{textAlign: 'left', display: 'flex', alignItems: 'center'}} onClick={''}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>Αφροδίτη Καπετανάκη</div> 
                    </button>

                    <button className="contract" style={{textAlign: 'left', display: 'flex', alignItems: 'center'}} onClick={''}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>Σωτήρης Γκούλιας</div> 
                    </button>

                    <button className="contract" style={{textAlign: 'left', display: 'flex', alignItems: 'center'}} onClick={''}>
                        <div style={{ display: 'flex', flexDirection: 'column'}}>Αναστασία Μαυρίκου</div> 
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