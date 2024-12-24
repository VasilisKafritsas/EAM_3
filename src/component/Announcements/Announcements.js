import Header from "../Header/Header"
import Box from '../../BlueBox';
import BackButton from "../../BackButton";

export default function Announcements () {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '40px'}}>
                    <div style={{textAlign: 'left',
                        marginTop: '24px',
                        border: '1px solid black',
                        height: 'fit-content',
                        padding: '15px',
                        paddingTop: '8px',
                        borderRadius: '8px'}}>
                        <div style={{fontSize: '24px', fontWeight: 'bold'}}>Ανακοινώσεις</div>
                        <div style={{fontSize: '18px', lineHeight: '32px', marginTop: '5px'}}>
                            <a href="https://ntantades.gov.gr/pdf/%CE%91%CE%9D%CE%91%CE%9A%CE%9F%CE%99%CE%9D%CE%A9%CE%A3%CE%97.pdf">Ολοκλήρωση του πιλοτικού προγράμματος "Νταντάδες της Γειτονιάς"</a><br/>
                            <a href="https://ntantades.gov.gr/pdf/FEK-2023-Tefxos%20B-06267-downloaded%20-02_11_2023%20(2).pdf">ΦΕΚ: δημοσίευση της ΚΥΑ για αύξηση αξίας τοποθέτησης (voucher) - «Νταντάδες της Γειτονιάς»</a><br/>
                            <a href="https://ntantades.gov.gr/pdf/%CE%9D%CE%A4%CE%91%CE%9D%CE%A4%CE%91%CE%94%CE%95%CE%A3-%CE%91%CE%A5%CE%9E%CE%97%CE%A3%CE%97%20VOUCHER.pdf">Αύξηση της αξίας τοποθέτησης (voucher)</a><br/>
                            <a href="https://ntantades.gov.gr/pdf/%CE%9A%CE%B1%CE%B9%20%CE%BF%20%CE%94%CE%AE%CE%BC%CE%BF%CF%82%20%CE%91%CE%B8%CE%B7%CE%BD%CE%B1%CE%AF%CF%89%CE%BD%20%CF%83%CF%84%CE%BF%20%CF%80%CF%81%CF%8C%CE%B3%CF%81%CE%B1%CE%BC%CE%BC%CE%B1%20%C2%AB%CE%9D%CF%84%CE%B1%CE%BD%CF%84%CE%AC%CE%B4%CE%B5%CF%82%20%CF%84%CE%B7%CF%82%20%CE%93%CE%B5%CE%B9%CF%84%CE%BF%CE%BD%CE%B9%CE%AC%CF%82%C2%BB.pdf">Και ο Δήμος Αθηναίων στο πρόγραμμα «Νταντάδες της Γειτονιάς».</a><br/>
                            <a href="https://ntantades.gov.gr/pdf/21.04.2023_%20%CE%91%CE%A4_%CE%9D%CE%A4%CE%91%CE%9D%CE%A4%CE%91%CE%94%CE%95%CE%A3%20%CE%A4%CE%97%CE%A3%20%CE%93%CE%95%CE%99%CE%A4%CE%9F%CE%9D%CE%99%CE%91%CE%A3.pdf">Δελτίο Τύπου : Ενεργοποίηση της διαδικτυακής εκπαίδευσης για τη δράση «Νταντάδες της Γειτονιάς»</a><br/>
                            <a href="https://ntantades.gov.gr/pdf/%CE%9D%CE%A4%CE%91%CE%9D%CE%A4%CE%91%CE%94%CE%95%CE%A3_%CE%91%CE%9D%CE%91%CE%9A%CE%9F%CE%99%CE%9D%CE%A9%CE%A3%CE%97_%CE%9A%CE%91%CE%A4%CE%91%CE%A1%CE%A4%CE%99%CE%A3%CE%97.pdf">Ανακοίνωση προς υποψήφιους/υποψήφιες Επιμελητές/τριες</a>
                        </div>
                    </div>
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}