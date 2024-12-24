import './LandingPage.css';
// import React, { useEffect, useState } from 'react';
import image from './image.png';
import Header from '../Header/Header';
import CallIcon from '@mui/icons-material/Call';
import KeyboardDoubleArrowDownIcon from '@mui/icons-material/KeyboardDoubleArrowDown';
import footer_text from './footer_text.png'
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
    const navigate = useNavigate();

    function handleClickGuardianSpecifications() {
        navigate('/guardian_specifications');
    }
    function handleClickProfessionalSpecifications() {
        navigate('/professional_specifications');
    }
    return (
        <div>
            <Header/>
            <div className="landingpage">
                <div style={{display: 'flex', flexDirection: 'row', height: '100%'}}>
                    <div className="textgroup">
                        <div className="bigtext"> Δράση "Νταντάδες της γειτονιάς" </div>
                        <div className="smalltext"> Υπηρεσία κατ' οίκον φροντίδας βρεφών και νηπίων από 2 <br></br> μηνών έως 2,5 ετών </div>
                        <div style={{display: 'flex', flexDirection: 'row', marginLeft: '100px'}}>
                            <button className="button" onClick={handleClickGuardianSpecifications}>
                                Βρες Νταντά
                            </button>
                            <button className="button" onClick={handleClickProfessionalSpecifications} style={{marginLeft: '40px'}}>
                                Γίνε Νταντά
                            </button>
                        </div>
                    </div>
                    <img src={image} alt="logo" className="image"/>
                </div>
                <KeyboardDoubleArrowDownIcon style={{alignSelf: 'center'}}/>
                <div className="line" style={{color: 'white'}}> . </div>
                <div style={{display: 'flex', flexDirection: 'row'}}>
                    <div className="Box" style={{marginLeft: '50px'}}>
                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>Χρήσιμοι Σύνδεσμοι</div>
                        <div>
                            • <a href="https://ntantades.gov.gr/pdf/%CE%95%CE%9D%CE%97%CE%9C%CE%95%CE%A1%CE%A9%CE%A3%CE%97%20%CE%93%CE%99%CE%91%20%CE%A4%CE%97%CE%9D%20%CE%95%CE%A0%CE%95%CE%9E%CE%95%CE%A1%CE%93%CE%91%CE%A3%CE%99%CE%91%20%CE%A4%CE%A9%CE%9D%20%CE%A0%CE%A1%CE%9F%CE%A3%CE%A9%CE%A0%CE%99%CE%9A%CE%A9%CE%9D%20%CE%A3%CE%91%CE%A3%20%CE%94%CE%95%CE%94%CE%9F%CE%9C%CE%95%CE%9D%CE%A9%CE%9D%20%CE%9C%CE%95%CE%A3%CE%A9%20%CE%A4%CE%97%CE%A3%20%CE%A0%CE%99%CE%9B%CE%9F%CE%A4%CE%99%CE%9A%CE%97%CE%A3%20%CE%95%CE%A6%CE%91%CE%A1%CE%9C%CE%9F%CE%93%CE%97%CE%A3%20%CE%A4%CE%97%CE%A3%20%CE%94%CE%A1%CE%91%CE%A3%CE%97%CE%A3.pdf">Δήλωση Ιδιωτικότητας</a> <br/>
                            • <a href="https://ntantades.gov.gr/pdf/%CE%9F%CE%B4%CE%B7%CE%B3%CE%AF%CE%B5%CF%82%20%CE%B3%CE%B9%CE%B1%20%CE%B5%CF%81%CE%B3%CF%8C%CF%83%CE%B7%CE%BC%CE%BF.pdf">Έκδοση/Εξαργύρωση Εργοσήμου</a> <br/>
                            • <a href="https://ntantades.gov.gr/pdf/%CE%9F%CE%94%CE%97%CE%93%CE%99%CE%95%CE%A3%20%CE%93%CE%99%CE%91%20%CE%A4%CE%9F%CE%9D%20%CE%A5%CE%A0%CE%9F%CE%9B%CE%9F%CE%93%CE%99%CE%A3%CE%9C%CE%9F%20%CE%A4%CE%9F%CE%A5%20%CE%95%CE%A1%CE%93%CE%9F%CE%A3%CE%97%CE%9C%CE%9F%CE%A5.pdf">Οδηγίες για τον υπολογισμό Εργοσήμου</a>
                        </div>
                    </div>
                    <div className="Box" style={{marginLeft: 'auto', marginRight: '50px'}}>
                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>Επικοινωνία <CallIcon/></div> <br/>
                        <div>Τηλέφωνο: 2103258080 - 2103258090</div>
                        <div>Email: <a href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCKHRLckKQlQnbJjPCvzPmlxJkXqlbGJljKdHZJvHCtZPSVjVBPtnknKDzRlhpJlsgHzlCnq">ntantades@yeka.gr</a></div>
                    </div>
                </div>
                <img src={footer_text} alt="" style={{width: '90%', alignSelf: 'center', marginTop: '80px'}}></img>
            </div>
        </div>
    );
}
