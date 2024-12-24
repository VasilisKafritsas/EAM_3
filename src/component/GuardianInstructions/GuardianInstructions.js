import Header from "../Header/Header"
import Box from "../../BlueBox"
import BackButton from "../../BackButton"

export default function GuardianInstructions () {
    return (
        <div>
            <Header/>
            <div style={{display: 'flex', flexDirection: 'row'}}>
                <Box/>
                <div style={{display: 'flex', flexDirection: 'column', marginLeft: '40px'}}>
                    test
                    <BackButton/>
                </div>
            </div>
        </div>
    )
}