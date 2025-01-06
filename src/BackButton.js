import { useNavigate } from 'react-router-dom';
import './BackButton.css';

export default function BackButton () {
    const navigate = useNavigate();

    function handleClickBack() {
        navigate('/');
    }

    return (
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
                marginBottom: '20px',}}
            onClick={handleClickBack}
        >
            Πίσω
        </button>
    )
}