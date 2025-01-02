import BlueBox from "../../BlueBox";
import Header from "../Header/Header"
import { useNavigate } from 'react-router-dom';

export default function SearchProfessionalPreview() {
    const navigate = useNavigate();
        
    function handleClickBack() {
        navigate('/guardian_specifications');
    }

    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <BlueBox/>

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
                        marginTop: '20px'}}
                    onClick={handleClickBack}
                >
                    Πίσω
                </button>
            </div>
        </div>
    )
}