import './index.css';
// import React, { useEffect, useState } from 'react';
import image from './image.png';
import Header from '../Header';

export default function LandingPage() {
    return (
        <div>
            <Header/>
            <div className="landingpage">
                <div style={{display: 'flex', flexDirection: 'row'}}>
                    <div className="textgroup">
                        <div className="bigtext"> Δράση "Νταντάδες της γειτονιάς" </div>
                        <div className="smalltext"> Υπηρεσία κατ' οίκον φροντίδας βρεφών και νηπίων από 2 <br></br> μηνών έως 2,5 ετών </div>
                        <div style={{display: 'flex', flexDirection: 'row', marginLeft: '120px'}}>
                            <button className="button">
                                Γίνε Νταντά
                            </button>
                            <button className="button" style={{marginLeft: '40px'}}>
                                Βρες Νταντά
                            </button>
                        </div>
                    </div>
                    <img src={image} alt="logo" className="image"/>
                </div>
            </div>
        </div>
    );
}
