import Header from "../Header/Header";
import Box from "../../BlueBox";
import BackButton from "../../BackButton";
import CallIcon from '@mui/icons-material/Call';

export default function Contact () {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{textAlign: 'left', marginLeft: '40px', marginTop: '24px'}}>
                    <div className="Box" style={{marginLeft: 'auto', marginRight: '50px'}}>
                        <div style={{fontSize: '24px', fontWeight: 'bold'}}>Επικοινωνία <CallIcon/></div> <br/>
                            <div>Τηλέφωνο: 2103258080 - 2103258090</div>
                            <div>Email: <a href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCKHRLckKQlQnbJjPCvzPmlxJkXqlbGJljKdHZJvHCtZPSVjVBPtnknKDzRlhpJlsgHzlCnq">ntantades@yeka.gr</a></div>
                        </div>
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}