import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import { useNavigate } from 'react-router-dom';

export default function Contracts() {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/contracts');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}> 
                <BlueBox/>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '40px'}}>
                    <div style={{textAlign: 'left', marginTop: '24px'}}>
                        <div style={{fontSize: '24px', fontWeight: 'bold'}}>Θεόδωρος Τρέκκας</div>
                    </div>

                    <div style={{border: '1px solid black', borderRadius: '8px', padding: '20px', marginTop: '20px', display: 'flex', flexDirection: 'column'}}>
                        <div style={{display: 'flex', flexDirection: 'row'}}>
                            <div style={{display: 'flex', flexDirection: 'column', textAlign: 'left', fontWeight: 'bold'}}> 
                                <span>Όνομα Γονέα: </span>
                                <span style={{marginTop: '15px'}}>Όνομα Νταντάς: </span>
                                <span style={{marginTop: '15px'}}>ΑΜ Νταντάς: </span>
                                <span style={{marginTop: '15px'}}>Χρόνος Απασχόλησης: </span>
                                <span style={{marginTop: '15px'}}>Ημέρες Απασχόλησης: </span>
                                <span style={{marginTop: '15px'}}>Ώρες Απασχόλησης: </span>
                                <span style={{marginTop: '15px'}}>Ημερομηνία Έναρξης: </span>
                                <span style={{marginTop: '15px'}}>Ημερομηνία Λήξης: </span>
                                <span style={{marginTop: '15px'}}>Ηλικία Παιδιού: </span>
                            </div>
                            <div style={{display: 'flex', flexDirection: 'column', textAlign: 'left', marginLeft: '80px'}}> 
                                <span>Θεόδωρος Τρέκκας</span>
                                <span style={{marginTop: '15px'}}>Κορίνα Σταθοπούλου</span>
                                <span style={{marginTop: '15px'}}>113202402</span>
                                <span style={{marginTop: '15px'}}>Μερική</span>
                                <span style={{marginTop: '15px'}}>Δευτέρα, Τρίτη, Παρασκευή</span>
                                <span style={{marginTop: '15px'}}>10π.μ. - 2μ.μ.</span>
                                <span style={{marginTop: '15px'}}>11/09/2025</span>
                                <span style={{marginTop: '15px'}}>11/12/2025</span>
                                <span style={{marginTop: '15px'}}>18 μηνών</span>
                            </div>
                        </div>

                        <div style={{display: 'flex', flexDirection: 'row'}}>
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
                                marginBottom: '30px',}}
                            onClick={handleClickBack}
                            >
                                Απόρριψη
                            </button>
                            <button
                            className="SearchProfessionalButton"
                            style={{
                                width: '200px',
                                height: '50px',
                                borderRadius: '8px',
                                color: 'white',
                                fontSize: '20px',
                                boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)',
                                cursor: 'pointer',
                                marginTop: '20px',
                                marginBottom: '30px',}}
                            onClick={handleClickBack}
                            >
                                Υπογραφή
                            </button>
                        </div>
                    </div>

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
                            marginBottom: '30px',}}
                        onClick={handleClickBack}
                    >
                        Πίσω
                    </button>
                </div>
            </div>
        </div>
    )
}