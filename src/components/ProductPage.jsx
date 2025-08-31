import React, { useState } from "react";
import ProductMain from "../assets/Container.png";
import Frame1 from "../assets/Label → Label paints.png";
import Frame2 from "../assets/Label → Label paints-1.png";
import Frame3 from "../assets/Label → Label paints-2.png";
import Frame4 from "../assets/Label → Label paints-3.png";
import Frame5 from "../assets/Label → Label paints-4.png";
import Frame6 from "../assets/Label → Label paints-5.png";
import Frame7 from "../assets/Label → Label paints-6.png";
import ModalOpener from "../assets/Label → Label paints-5.png";
import ModalOpener1 from "../assets/modal-opener-1.png";
import ModalOpener2 from "../assets/modal-opener-2.png";
import Certifications from "../assets/certifications.png";
import Cert1 from "../assets/certifications-1.png";
import Cert2 from "../assets/certifications-2.png";
import Cert3 from "../assets/certifications-3.png";
import Cert4 from "../assets/certifications-4.png";
import Cert5 from "../assets/certifications-5.png";
import Colourclub from "../assets/Colourclub Logo.png";
import Afterpay from "../assets/Button - Afterpay logo - Opens a dialog → SVG.png";
import Link3 from "../assets/Item → Link-3.png";
import  Link1 from "../assets/Item → Link-1.png";
import  Link2 from "../assets/Item → Link-2.png";
import FrameA from "../assets/Frame 1484578585.png";
import FrameB from "../assets/Frame 1484578586.png";
import FrameC from "../assets/image.png";

export default function ProductPage() {
  const [qty, setQty] = useState(1);
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="container main-section">
      <div className="product-grid">
        <div className="left-col">
          <div className="hero">
            <div className="hero-inner">
              <div className="hero-art">
                <img src={ProductMain} alt="Manuka jar main" />
              </div>
            </div>
          </div>

          <div className="gallery-grid" aria-hidden>
            <div className="gallery-item"><img src={ModalOpener1} alt="thumb A" /></div>
            <div className="gallery-item"><img src={ModalOpener2} alt="thumb B" /></div>
            <div className="gallery-item"><img src={ModalOpener} alt="thumb C" /></div>
            <div className="gallery-item"><img src={Link1} alt="thumb D" /></div>
            <div className="gallery-item"><img src={Link2} alt="thumb E" /></div>
            <div className="gallery-item"><img src={Link3} alt="thumb F" /></div>
          </div>
        </div>

        <aside className="right-col" aria-labelledby="product-title">
          <div>
            <h1 id="product-title" className="title">Manuka Honey</h1>
            <div className="kv">
              <div className="label kv-item"><span className="label">UMF™</span> <span className="value">24+</span></div>
              <div className="label kv-item"><span className="label">MGO</span> <span className="value">1122+</span></div>
            </div>

            <div style={{marginTop:12}}>
              <button className="info-bubble" onClick={()=>setShowModal(true)}>
                <span>What is UMF and MGO?</span>
              </button>
            </div>

            <p className="desc" style={{marginTop:12}}>
              For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.
            </p>

            <div className="badges" style={{marginTop:14}}>
              <img src={Certifications} alt="certifications" style={{height:44}}/>
              <img src={Cert1} alt="c1" style={{height:34}}/>
              <img src={Cert2} alt="c2" style={{height:34}}/>
              <img src={Cert3} alt="c3" style={{height:34}}/>
              <img src={Cert4} alt="c4" style={{height:34}}/>
              <img src={Cert5} alt="c4" style={{height:34}}/>
            </div>
          </div>

          {/* Size / variants */}
          <div style={{marginTop:14}}>
            <div style={{fontWeight:700, fontSize:13}}>SIZE (SELECT ONE)</div>
            <div className="variants" role="list">
              <div className="variant-item selected"><img src={Frame7} alt="variant 125g" style={{width:48}}/></div>
              <div className="variant-item"><img src={Frame1} alt="variant 250g" style={{width:48}}/></div>
              <div className="variant-item"><img src={Frame3} alt="variant 500g" style={{width:48}}/></div>
              <div className="variant-item"><img src={Frame4} alt="variant 500g" style={{width:48}}/></div>
              <div className="variant-item"><img src={Frame5} alt="variant 500g" style={{width:48}}/></div>
              <div className="variant-item"><img src={Frame6} alt="variant 500g" style={{width:48}}/></div>
            </div>
          </div>

          {/* payment */}
          <div className="payment-wrap">
            <div style={{fontWeight:700, fontSize:13}}>PAYMENT OPTIONS (SELECT ONE)</div>
            <img src={Afterpay} alt="c4" style={{height:15}}/>
            <div className="payment-row" style={{marginTop:12}}>
              <div style={{flex:1}}>
                <div style={{display:'flex', gap:8, alignItems:'center'}}>
                  <div style={{background:'#F7C94C', padding:'10px 14px', borderRadius:20, fontWeight:700}}>One-time purchase</div>
                  <div style={{marginLeft:'auto', fontWeight:700}}>$55.88 USD</div>
                </div>
              </div>
              <div style={{flex:1}}>
                <div style={{display:'flex', gap:8, alignItems:'center', justifyContent:'flex-end'}}>
                  <div style={{borderRadius: 20,padding: '10px 14px',border: '1px solid rgba(0,0,0,0.06)',}}>Subscribe & save 20%</div>
                  <div style={{fontWeight:700}}>$44.70 USD</div>
                </div>
              </div>
            </div>
          </div>

          <div className="qty-row" style={{marginTop:12}}>
            <div style={{fontWeight:700}}>SELECT QUANTITY</div>
            <div style={{display:'flex', gap:12, alignItems:'center', marginLeft:8}}>
              <div className="qty" aria-label="quantity">
                <button onClick={()=>setQty(q=>Math.max(1,q-1))}>-</button>
                <input aria-live="polite" value={qty} readOnly />
                <button onClick={()=>setQty(q=>q+1)}>+</button>
              </div>
              <button className="btn-primary">ADD TO CART</button>
            </div>
          </div>

          {/* bundle */}
          <div className="bundle-card">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div style={{fontWeight:700}}>Beauty Bundle</div>
              <div style={{color:'#27A36C', fontWeight:700}}>$430.88 USD</div>
            </div>
            <div className="bundle-items" style={{marginTop:12}}>
              <div style={{textAlign:'center'}}>
                <img src={FrameA} alt="umf20" style={{width:72}}/>
                <div className="small-muted">UMF 20+</div>
              </div>
              <div style={{textAlign:'center'}}>
                <img src={FrameC} alt="umf24" style={{width:72}}/>
                <div className="small-muted">UMF 24+</div>
              </div>
              <div style={{textAlign:'center'}}>
                <img src={FrameB} alt="spoon" style={{width:48}}/>
                <div className="small-muted">Wooden Spoon</div>
              </div>
            </div>
            <div style={{marginTop:12, textAlign:'center'}}>
              <button className="btn-primary" style={{background:'#222', padding:'10px 18px'}}>ADD BUNDLE TO CART</button>
            </div>
          </div>

          {/* scale & taste */}
          <div className="scale-row">
            <div style={{fontWeight:700}}>UMF™ SCALE</div>
            <div className="scale-list" style={{marginTop:8}}>
              <img src={Colourclub} alt="umf scale" style={{height:36}}/>
            </div>

            <div className="taste-row">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div className="small-muted">TASTE PROFILE</div>
                <div className="small-muted">Clean & Intense — Bold & Intense</div>
              </div>
              <input type="range" min="0" max="100" defaultValue="62" />
            </div>
          </div>
        </aside>
      </div>

      {showModal && (
        <div role="dialog" aria-modal="true" style={{
          position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'flex-start', justifyContent:'center', padding:20
        }}>
          <div style={{background:'#fff', borderRadius:12, padding:18, maxWidth:720, width:'100%', border:'1px solid rgba(0,0,0,0.06)'}}>
            <h3>What is UMF and MGO?</h3>
            <div style={{display:'grid', gap:12}}>
              <div style={{background:'#f6f6f6', padding:12, borderRadius:8}}>
                <strong>UMF</strong> is the strength and purity rating of Manuka honey.
                <div className="small-muted" style={{marginTop:6}}>The higher the number, the greater the potency and rarity of Manuka honey.</div>
              </div>
              <div style={{background:'#f6f6f6', padding:12, borderRadius:8}}>
                <strong>MGO</strong> is the key natural compound that gives Manuka honey its antibacterial strength.
                <div className="small-muted" style={{marginTop:6}}>The higher the number, the higher the antibacterial properties in the honey.</div>
              </div>
            </div>
            <div style={{textAlign:'center', marginTop:12}}>
              <button onClick={()=>setShowModal(false)} style={{padding:'10px 14px', borderRadius:10, border:'1px solid rgba(0,0,0,0.06)'}}>Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
