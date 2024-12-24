import Header from "../Header/Header"
import Box from "../../Box";
import BackButton from "../../BackButton";

export default function GuardianSpecifications() {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold'}}>Προδιαγραφές Κηδεμόνων</div>
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}