import React from "react";
import Cert from "../assets/certifications.png";
import Cert1 from "../assets/certifications-1.png";
import Cert2 from "../assets/certifications-2.png";
import Cert3 from "../assets/certifications-3.png";
import Cert4 from "../assets/certifications-4.png";
import Cert5 from "../assets/certifications-5.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:16}}>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <img src={Cert} alt="cert1" style={{height:36}}/>
            <img src={Cert1} alt="cert1" style={{height:36}}/>
            <img src={Cert2} alt="cert2" style={{height:36}}/>
            <img src={Cert3} alt="cert3" style={{height:36}}/>
            <img src={Cert4} alt="cert4" style={{height:36}}/>
            <img src={Cert5} alt="cert4" style={{height:36}}/>
          </div>
          <div className="small-muted">© New Zealand Honey Co.</div>
        </div>
      </div>
    </footer>
  );
}
