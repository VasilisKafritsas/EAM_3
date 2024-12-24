import Header from "../Header/Header"
import Box from "../../BlueBox";
import BackButton from "../../BackButton";

export default function ProfessionalSpecifications() {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Προδιαγραφές Νταντάδων</div>
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}