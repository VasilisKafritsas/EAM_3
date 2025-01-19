import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { useNavigate } from 'react-router-dom';

export default function Reviews() {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/profile_guardian');
    }

    function handleClick() {
        navigate('');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}> 
                <BlueBox/>  
                <div style={{display: 'flex', flexDirection: 'column'}}> 
                <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', marginLeft: '40px', marginTop: '24px', marginBottom: '24px'}}>Αξιολογήσεις</div>

                    <button className="contract" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }} onClick={handleClick}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>Ελένη Γερίδη</span>
                            <div style={{ fontSize: '24px' }}>&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                        </div>
                        <div style={{ fontSize: '14px', marginTop: '8px' }}>Θα δούλευα μαζί της ξανά και ξ...</div>
                    </button>

                    <button className="contract" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}} onClick={handleClick}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>Διονυσία Σούκερα</span>
                            <div style={{ fontSize: '24px' }}>&#9733;&#9733;&#9733;&#9733;&#9734;</div>
                        </div>
                        <div style={{ fontSize: '14px', marginTop: '8px' }}>Συνεργαστήκαμε πολύ λίγο, αλλά...</div>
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