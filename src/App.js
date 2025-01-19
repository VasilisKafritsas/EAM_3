import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from './component/Register/Register';
import Login from './component/Login/Login';
import ProfileGuardian from './component/ProfileGuardian/ProfileGuardian';
import ProfileProfessional from './component/ProfileProfessional/ProfileProfessional';
import LandingPage from './component/LandingPage/LandingPage';
import FAQGuardian from './component/FAQ_Guardian/FAQ_Guardian';
import FAQProfessional from './component/FAQ_Proffessional/FAQ_Professional';
import Contact from './component/Contact/Contact';
import Announcements from './component/Announcements/Announcements';
import GuardianSpecifications from './component/GuardianSpecifications/GuardianSpecifications';
import ProfessionalSpecifications from './component/ProfessionalSpecifications/ProfessionalSpecifications';
import GuardianInstructions from './component/GuardianInstructions/GuardianInstructions';
import ProfessionalInstructions from './component/ProfessionalInstructions/ProfessionalInstructions';
import SearchProfessional from './component/SearchProfessional/SearchProfessional';
import SearchProfessionalPreview from './component/SearchProfessionalPreview/SearchProfessionalPreview';
import SearchResults from './component/SearchResults/SearchResults';
import BasicInfoProfessional from './component/BasicInfoProfessional/BasicInfoProfessional';
import OtherInfoProfessional from './component/OtherInfoProfessional/OtherInfoProfessional';
import TermsAcceptanceProfessional from './component/TermsAcceptanceProfessional/TermsAcceptanceProfessional';
import AdProfessional from './component/AdProfessional/AdProfessional';
import BasicInfoGuardian from './component/BasicInfoGuardian/BasicInfoGuardian';
import Contracts from './component/Contracts/Contracts';
import ContractSignatures from './component/ContractSignatures/ContractSignatures';
import Payments from './component/Payments/Payments';
import OpenPayments from './component/OpenPayments/OpenPayments';
import Chats from './component/Chats/Chats';
import OpenChat from './component/OpenChat/OpenChat';
import Reviews from './component/Reviews/Reviews';



function App() {
  
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="profile_guardian" element={<ProfileGuardian/>} />
          <Route path="profile_professional" element={<ProfileProfessional/>} />
          <Route path="register" element={<Register/>} />
          <Route path="login" element={<Login/>} />
          <Route path="faq_guardian" element={<FAQGuardian/>} />
          <Route path="faq_professional" element={<FAQProfessional/>} />
          <Route path="contact" element={<Contact/>} />
          <Route path="announcements" element={<Announcements/>} />
          <Route path="guardian_specifications" element={<GuardianSpecifications/>} />
          <Route path="professional_specifications" element={<ProfessionalSpecifications/>} />
          <Route path="guardian_instructions" element={<GuardianInstructions/>} />
          <Route path="professional_instructions" element={<ProfessionalInstructions/>} />
          <Route path="search_professional" element={<SearchProfessional/>} />
          <Route path="search_professional_preview" element={<SearchProfessionalPreview/>} />
          <Route path="search_results" element={<SearchResults/>} />
          <Route path="basic_info_professional" element={<BasicInfoProfessional/>} />
          <Route path="other_info_professional" element={<OtherInfoProfessional/>}/>
          <Route path="terms_acceptance_professional" element={<TermsAcceptanceProfessional/>}/>
          <Route path="ad_professional" element={<AdProfessional/>}/>
          <Route path="basic_info_guardian" element={<BasicInfoGuardian/>} />
          <Route path="contracts" element={<Contracts/>} />
          <Route path="contract_signature" element={<ContractSignatures/>} />
          <Route path="payments" element={<Payments/>} />
          <Route path="open_payments" element={<OpenPayments/>} />
          <Route path="chats" element={<Chats/>} />
          <Route path="open_chat" element={<OpenChat/>} />
          <Route path="reviews" element={<Reviews/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
