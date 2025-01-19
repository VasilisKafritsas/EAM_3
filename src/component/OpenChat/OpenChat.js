import React, { useState } from 'react';
import Header from "../Header/Header"
import BlueBox from "../../BlueBox";
import PhoneIcon from '@mui/icons-material/Phone';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

export default function OpenChat() {
    const [messages, setMessages] = useState([
        { text: "Is there anything I could do for you?", type: "received" },
        { text: "If you could please recommend me to any of your friends that would be great", type: "sent" },
        { text: "There's a friend of mine, Sophia, said she would like to meet you.", type: "received" },
        { text: "Oh, I would love to have her number! I'm sure she's as lovely as you are!", type: "sent" },
        { text: "Thank you very much dear, I will send you her number as soon as I find it!", type: "received" },
    ]);

    const [newMessage, setNewMessage] = useState("");

    const handleSend = () => {
        if (newMessage.trim() !== "") {
            setMessages([...messages, { text: newMessage, type: "sent" }]);
            setNewMessage("");
        }
    };

    return (
        <div>
        <Header/>
        <div style={{display: 'flex', flexDirection: 'row'}}>
        <BlueBox/>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', backgroundColor: '#f0f0f0' }}>
                <div style={{fontSize: '24px', fontWeight: 'bold', textAlign: 'left',display: 'flex', flexDirection: 'row'}}>
                    Mairy Bains
                    <PhoneIcon style={{ marginLeft: '10px', cursor: 'pointer' }} />
                    <CameraAltIcon style={{ marginLeft: '10px', cursor: 'pointer' }} />
                </div>
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        style={{
                            maxWidth: '60%',
                            margin: '10px 0',
                            padding: '10px 15px',
                            borderRadius: '10px',
                            alignSelf: msg.type === 'sent' ? 'flex-end' : 'flex-start',
                            backgroundColor: msg.type === 'sent' ? '#007bff' : 'white',
                            color: msg.type === 'sent' ? 'white' : 'black',
                            border: msg.type === 'received' ? '1px solid #ddd' : 'none',
                        }}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>
            <div style={{ display: 'flex', padding: '10px', borderTop: '1px solid #ddd' }}>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    style={{ flex: 1, padding: '10px', fontSize: '16px', border: '1px solid #ddd', borderRadius: '5px' }}
                    placeholder="Type a message..."
                />
                <button
                    onClick={handleSend}
                    style={{
                        marginLeft: '10px',
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                    }}
                >
                    Send
                </button>
            </div>
        </div>
        </div>
     </div>
    );
}
