import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import "./Contracts.css"
import { useNavigate } from 'react-router-dom';

export default function Contracts() {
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
                    <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left', marginLeft: '40px', marginTop: '24px', marginBottom: '24px'}}>Συμφωνητικά</div>
                    <button className="contract" onClick={handleClickOpenContract}>Θεόδωρος Τρέκκας</button>
                    <button className="contract">Mairy Bains</button>
                    <button className="contract">Mairy Bains</button>
                    <button className="contract">Mairy Bains</button>
                    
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