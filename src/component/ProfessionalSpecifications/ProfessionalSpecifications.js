import Header from "../Header/Header"
import Box from "../../BlueBox";
import BackButton from "../../BackButton";
import './ProfessionalSpecifications.css';

export default function ProfessionalSpecifications() {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Προδιαγραφές Επαγγελματιώνν</div>
                    <a href="https://ntantades.gov.gr/pdf/%CE%9D%CF%84%CE%B1%CE%BD%CF%84%CE%AC%CE%B4%CE%B5%CF%82%20%CF%84%CE%B7%CF%82%20%CE%93%CE%B5%CE%B9%CF%84%CE%BF%CE%BD%CE%B9%CE%AC%CF%82%20-%203%CE%B7%20%CE%A4%CF%81%CE%BF%CF%80%CE%BF%CF%80%CE%BF%CE%AF%CE%B7%CF%83%CE%B7%20%CE%A0%CF%81%CF%8C%CF%83%CE%BA%CE%BB%CE%B7%CF%83%CE%B7%CF%82%20%CF%80%CF%81%CE%BF%CF%82%20%CE%A5%CF%80%CE%BF%CF%88%CE%AE%CF%86%CE%B9%CE%BF%CF%85%CF%82-%CE%B5%CF%82%20%CE%95%CF%80%CE%B9%CE%BC%CE%B5%CE%BB%CE%B7%CF%84%CE%AD%CF%82-%CF%84%CF%81%CE%B9%CE%B5%CF%82%20-%20%CE%9F%CE%BA%CF%84%CF%8E%CE%B2%CF%81%CE%B9%CE%BF%CF%82%202024.pdf" style={{fontSize: '18px', lineHeight: '40px', marginTop: '5px'}}>Πρόσκληση Επαγγελματιών</a><br/>
                    <BackButton/>
                    <button className="ButtonApplication" style={{marginLeft: '40px', color: 'white', width: '200px', height: '50px', borderRadius: '8px', fontSize: '20px', boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)', cursor: 'pointer'}}>
                        Αίτηση
                    </button>
                </div>
            </div>
        </div>
    )
}