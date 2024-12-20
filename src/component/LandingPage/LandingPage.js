import './LandingPage.css';
// import React, { useEffect, useState } from 'react';
import image from './image.png';
import Header from '../Header/Header';
import CallIcon from '@mui/icons-material/Call';
import KeyboardDoubleArrowDownIcon from '@mui/icons-material/KeyboardDoubleArrowDown';
import footer_text from './footer_text.png'

export default function LandingPage() {
    return (
        <div>
            <Header/>
            <div className="landingpage">
                <div style={{display: 'flex', flexDirection: 'row', height: '100%'}}>
                    <div className="textgroup">
                        <div className="bigtext"> Δράση "Νταντάδες της γειτονιάς" </div>
                        <div className="smalltext"> Υπηρεσία κατ' οίκον φροντίδας βρεφών και νηπίων από 2 <br></br> μηνών έως 2,5 ετών </div>
                        <div style={{display: 'flex', flexDirection: 'row', marginLeft: '100px'}}>
                            <button className="button">
                                Βρες Νταντά
                            </button>
                            <button className="button" style={{marginLeft: '40px'}}>
                                Γίνε Νταντά
                            </button>
                        </div>
                    </div>
                    <img src={image} alt="logo" className="image"/>
                </div>
                <KeyboardDoubleArrowDownIcon style={{alignSelf: 'center'}}/>
                <div className="line"> test </div>
                <div style={{display: 'flex', flexDirection: 'row'}}>
                    <div className="Box" style={{marginLeft: '50px'}}>
                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>Χρήσιμοι Σύνδεσμοι</div>
                        <div>
                            • <a href="/register">Δήλωση Ιδιωτικότητας</a> <br/>
                            • <a href="/register">Έκδοση/Εξαργύρωση Εργοσήμου</a> <br/>
                            • <a href="/register">Οδηγίες για τον υπολογισμό Εργοσήμου</a>
                        </div>
                    </div>
                    <div className="Box" style={{marginLeft: 'auto', marginRight: '50px'}}>
                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>Επικοινωνία <CallIcon/></div> <br/>
                        <div>Τηλέφωνο: 2103258080 - 2103258090</div>
                        <div>Email: <a href="/register">ntantades@yeka.gr</a></div>
                    </div>
                </div>
                <img src={footer_text} alt="" style={{width: '90%', alignSelf: 'center', marginTop: '80px'}}></img>
            </div>
        </div>
    );
}
