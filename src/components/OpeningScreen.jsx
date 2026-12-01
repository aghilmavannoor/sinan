import { useState, useEffect, useRef } from 'react'
import styles from './OpeningScreen.module.css'
import groomPhoto from '../assets/groom-photo.jpg'
import bridePhoto from '../assets/bride-photo.jpg'

function SakuraFlower({ cx, cy, r = 10, opacity = 0.9 }) {
  const petals = [0, 72, 144, 216, 288]
  return (
    <g transform={`translate(${cx}, ${cy})`} opacity={opacity}>
      {petals.map((deg, idx) => (
        <ellipse
          key={idx}
          cx={0}
          cy={-r * 0.62}
          rx={r * 0.42}
          ry={r * 0.64}
          fill={idx % 2 === 0 ? '#F7D2DC' : '#F2BAC8'}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx={0} cy={0} r={r * 0.24} fill="#E8D5A3" />
      <circle cx={0} cy={0} r={r * 0.12} fill="#C9A84C" opacity="0.85" />
    </g>
  )
}

function CardCornerFloral() {
  return (
    <svg viewBox="0 0 90 90" fill="none" style={{ width: '100%', height: '100%' }}>
      <path d="M0 0 Q38 14 58 58 Q68 80 74 90" stroke="#C9A84C" strokeWidth="0.9" opacity="0.45" fill="none" />
      <path d="M36 14 Q60 6 84 14" stroke="#C9A84C" strokeWidth="0.85" opacity="0.38" fill="none" />
      <SakuraFlower cx={76} cy={14} r={7} opacity={0.85} />
      <ellipse cx={62} cy={22} rx="4.5" ry="2" fill="#9BAD9A" opacity="0.4" transform="rotate(24 62 22)" />
    </svg>
  )
}

export default function OpeningScreen({ onOpen, onTriggerBurst, isExiting }) {
  // Stages: 'closed' -> 'unsealing' -> 'opening' -> 'revealed'
  const [stage, setStage] = useState('closed')
  const [flapBehind, setFlapBehind] = useState(false)
  const timersRef = useRef([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return
    setStage('unsealing')
    if (onTriggerBurst) onTriggerBurst()

    const t1 = setTimeout(() => {
      setStage('opening')
    }, 480)

    const tFlap = setTimeout(() => {
      setFlapBehind(true)
    }, 930)

    const t2 = setTimeout(() => {
      setStage('revealed')
    }, 2150)

    timersRef.current.push(t1, tFlap, t2)
  }

  const handleSkip = (e) => {
    e.stopPropagation()
    timersRef.current.forEach(clearTimeout)
    onOpen()
  }

  return (
    <div className={`${styles.screen} ${isExiting ? styles.exit : ''}`}>
      {/* Skip animation button */}
      <button
        type="button"
        className={styles.skipBtn}
        onClick={handleSkip}
        aria-label="Skip opening animation"
      >
        Skip Intro →
      </button>

      {/* Background twinkling stars & constellations */}
      <svg className={styles.starField} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[
          [[85, 110], [155, 70]],
          [[155, 70], [225, 105]],
          [[225, 105], [285, 65]],
          [[910, 195], [975, 155]],
          [[975, 155], [1035, 185]],
          [[1035, 185], [1090, 145]],
        ].map(([[x1, y1], [x2, y2]], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(201,168,76,0.18)" strokeWidth="0.8" />
        ))}
        {[
          [85, 110, 1.6, 2.3], [155, 70, 2.1, 3.1], [225, 105, 1.3, 2.7], [285, 65, 1.9, 3.5],
          [340, 45, 1.4, 2.9], [795, 35, 1.4, 3.3], [910, 195, 1.8, 2.1], [975, 155, 2.1, 3.7],
          [1035, 185, 1.6, 2.8], [1090, 145, 1.3, 3.2], [1150, 75, 1.9, 4.0], [145, 310, 1.4, 3.6],
          [1055, 325, 1.7, 2.9], [850, 52, 1.6, 2.6], [950, 280, 1.5, 3.9], [60, 250, 1.1, 3.2],
          [210, 620, 1.2, 3.4], [1020, 610, 1.3, 2.9],
        ].map(([cx, cy, r, dur], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#C9A84C">
            <animate attributeName="opacity" values="0.9;0.15;0.9" dur={`${dur}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {[[180, 175, 3.4], [855, 52, 2.6], [110, 420, 3.1], [1080, 380, 2.8], [260, 680, 3.2]].map(([cx, cy, dur], i) => (
          <path
            key={i}
            d={`M${cx} ${cy - 7}L${cx + 2.2} ${cy - 2.2}L${cx + 7} ${cy}L${cx + 2.2} ${cy + 2.2}L${cx} ${cy + 7}L${cx - 2.2} ${cy + 2.2}L${cx - 7} ${cy}L${cx - 2.2} ${cy - 2.2}Z`}
            fill="#C9A84C"
          >
            <animate attributeName="opacity" values="0.75;0.12;0.75" dur={`${dur}s`} repeatCount="indefinite" />
          </path>
        ))}
      </svg>

      {/* Glowing Crescent Moon */}
      <svg className={styles.moon} viewBox="0 0 110 110" aria-hidden="true">
        <defs>
          <filter id="moonGlowEnv">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <radialGradient id="moonGradEnv" cx="60%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#F3E2B3" />
            <stop offset="100%" stopColor="#C9A84C" />
          </radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="none" stroke="rgba(201,168,76,0.16)" strokeWidth="1.2" />
        <path
          d="M55 18 Q84 28 90 55 Q84 82 55 92 Q76 82 76 55 Q76 28 55 18 Z"
          fill="url(#moonGradEnv)"
          filter="url(#moonGlowEnv)"
        />
        <circle cx="64" cy="34" r="2" fill="rgba(250,247,242,0.6)" />
        <circle cx="72" cy="50" r="1.3" fill="rgba(250,247,242,0.45)" />
        <circle cx="62" cy="66" r="1.6" fill="rgba(250,247,242,0.4)" />
      </svg>

      {/* Cherry Blossom Branches framing lower corners */}
      <svg className={`${styles.branch} ${styles.branchLeft}`} viewBox="0 0 360 450" fill="none" aria-hidden="true">
        <path d="M0 450 Q70 320 115 240 Q155 165 175 85" stroke="#B78F8D" strokeWidth="2.4" fill="none" opacity="0.48" />
        <path d="M115 240 Q175 218 225 195" stroke="#B78F8D" strokeWidth="1.8" fill="none" opacity="0.38" />
        <ellipse cx="182" cy="97" rx="8" ry="3" fill="#9BAD9A" opacity="0.42" transform="rotate(-30 182 97)" />
        <ellipse cx="226" cy="183" rx="7.5" ry="2.8" fill="#9BAD9A" opacity="0.38" transform="rotate(20 226 183)" />
        <SakuraFlower cx={175} cy={85} r={13} opacity={0.88} />
        <SakuraFlower cx={225} cy={195} r={12} opacity={0.85} />
        <SakuraFlower cx={112} cy={258} r={10} opacity={0.78} />
      </svg>

      <svg className={`${styles.branch} ${styles.branchRight}`} viewBox="0 0 360 450" fill="none" aria-hidden="true">
        <path d="M0 450 Q70 320 115 240 Q155 165 175 85" stroke="#B78F8D" strokeWidth="2.4" fill="none" opacity="0.46" />
        <path d="M115 240 Q175 218 220 195" stroke="#B78F8D" strokeWidth="1.8" fill="none" opacity="0.36" />
        <ellipse cx="182" cy="97" rx="8" ry="3" fill="#9BAD9A" opacity="0.38" transform="rotate(-30 182 97)" />
        <SakuraFlower cx={175} cy={85} r={13} opacity={0.86} />
        <SakuraFlower cx={220} cy={195} r={11.5} opacity={0.82} />
      </svg>

      {/* ========================================================
          SCENE 1 & 2: 3D INTERACTIVE LUXURY ENVELOPE
      ======================================================== */}
      {stage !== 'revealed' && (
        <div className={`${styles.envelopeScene} ${stage === 'opening' ? styles.sceneOpening : ''}`}>
          {/* Animated Groom & Bride Circular Celestial Lockets above the invitation envelope */}
          <div
            className={`${styles.introPortraitsRow} ${stage === 'unsealing' ? styles.portraitsUniting : ''} ${stage === 'opening' ? styles.portraitsFadeOut : ''}`}
            aria-hidden="true"
          >
            <div className={`${styles.medallion} ${styles.medallionLeft}`}>
              <div className={styles.medallionOrbit} />
              <div className={styles.medallionInner}>
                <img src={groomPhoto} alt="" className={styles.groomPortraitImg} />
              </div>
            </div>

            <div className={styles.medallionHeart}>
              <svg viewBox="0 0 28 26" fill="none" style={{ width: 22, height: 20 }}>
                <path
                  d="M14 24 C14 24 2 16 2 8.2 C2 4.5 4.8 2 8.2 2 C10.6 2 12.8 3.4 14 5.5 C15.2 3.4 17.4 2 19.8 2 C23.2 2 26 4.5 26 8.2 C26 16 14 24 14 24 Z"
                  fill="#F2C4CE"
                  stroke="#C9A84C"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div className={`${styles.medallion} ${styles.medallionRight}`}>
              <div className={styles.medallionOrbit} />
              <div className={styles.medallionInner}>
                <img src={bridePhoto} alt="" className={styles.bridePortraitImg} />
              </div>
            </div>
          </div>

          <p className={`${styles.awaitText} ${stage !== 'closed' ? styles.textFadeOut : ''}`}>
            A Special Invitation Awaits You
          </p>

          <div
            role="button"
            tabIndex={0}
            aria-label="Open wedding invitation envelope"
            className={`${styles.envelopeStage} ${stage === 'unsealing' ? styles.stageUnsealing : ''} ${stage === 'opening' ? styles.stageOpening : ''}`}
            onClick={handleOpenEnvelope}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleOpenEnvelope()
              }
            }}
          >
            {/* Soft aura glow behind envelope */}
            <div className={styles.envelopeGlow} aria-hidden="true" />

            <div className={styles.envelopeBody}>
              {/* Layer 1: Back wall & botanical inner lining */}
              <div className={styles.envelopeBack}>
                <div className={styles.innerLiningBorder} />
              </div>

              {/* Layer 2: Ivory card sliding up from inside the pocket */}
              <div className={`${styles.cardSliding} ${stage === 'opening' ? styles.cardRise : ''}`}>
                <div className={styles.cardPeekBorder}>
                  <span className={styles.cardPeekAr}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
                  <span className={styles.cardPeekSub}>TOGETHER WITH THEIR FAMILIES</span>
                  <span className={styles.cardPeekNames}>Muhammed Sinan &amp; Nasleena Nasrin</span>
                </div>
              </div>

              {/* Layer 3: Front V-pocket folds + M & N monogram */}
              <div className={styles.envelopePocketFront}>
                <div className={styles.pocketLeft} />
                <div className={styles.pocketRight} />
                <div className={styles.pocketBottom} />
                {/* Delicate metallic fold piping */}
                <svg className={styles.pocketSeams} viewBox="0 0 420 276" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 276 L210 127 L420 276" stroke="rgba(201,168,76,0.45)" strokeWidth="1.2" fill="none" />
                  <path d="M0 0 L210 146 L420 0" stroke="rgba(183,143,141,0.28)" strokeWidth="1" fill="none" />
                </svg>

                {/* Embossed Couple Monogram M & N on the front pocket */}
                <div className={styles.monogramWrap}>
                  <span className={styles.monogramText}>M &amp; N</span>
                </div>
              </div>

              {/* Layer 4: 3D Rotating Top Flap */}
              <div className={`${styles.envelopeFlapWrapper} ${stage === 'opening' ? styles.flapOpen : ''} ${flapBehind ? styles.flapBehind : ''}`}>
                <div className={styles.flapOuter}>
                  <svg className={styles.flapPiping} viewBox="0 0 420 160" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 2 L210 156 L418 2" stroke="rgba(201,168,76,0.52)" strokeWidth="1.3" fill="none" />
                  </svg>
                </div>
                <div className={styles.flapInner} />
              </div>

              {/* Layer 5: Golden Floral Wax Seal */}
              <div
                className={`${styles.waxSeal} ${stage === 'unsealing' ? styles.sealCracking : ''} ${stage === 'opening' ? styles.sealGone : ''}`}
                aria-hidden="true"
              >
                <svg viewBox="0 0 88 88" className={styles.waxSealSvg}>
                  <defs>
                    <radialGradient id="goldWaxGrad" cx="38%" cy="34%" r="68%">
                      <stop offset="0%" stopColor="#F5E4A8" />
                      <stop offset="45%" stopColor="#D3B055" />
                      <stop offset="85%" stopColor="#A98229" />
                      <stop offset="100%" stopColor="#8B681D" />
                    </radialGradient>
                  </defs>
                  {/* Organic melted wax edge */}
                  <path
                    d="M44 4 C54 3 62 8 70 14 C77 20 84 29 84 41 C85 52 80 63 72 72 C64 80 53 84 42 84 C30 84 19 79 12 70 C5 61 3 49 5 38 C7 27 14 17 23 11 C31 6 37 5 44 4 Z"
                    fill="url(#goldWaxGrad)"
                  />
                  {/* Inner recessed seal ring */}
                  <circle cx="44" cy="44" r="29" fill="none" stroke="#8B681D" strokeWidth="1.5" opacity="0.65" />
                  <circle cx="44" cy="44" r="26.5" fill="none" stroke="#F8EBC1" strokeWidth="0.9" opacity="0.7" />
                  {/* Embossed 5-petal cherry blossom relief */}
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="44"
                      cy="31"
                      rx="5.5"
                      ry="9"
                      fill="#F7E8BA"
                      opacity="0.78"
                      stroke="#9F7822"
                      strokeWidth="0.7"
                      transform={`rotate(${deg} 44 44)`}
                    />
                  ))}
                  <circle cx="44" cy="44" r="5" fill="#9F7822" opacity="0.85" />
                  <circle cx="44" cy="44" r="2.6" fill="#F8EBC1" opacity="0.9" />

                  {/* Animated crack lines when unsealing */}
                  <g className={styles.sealCrackLines}>
                    <path d="M44 10 L40 28 L47 44 L39 62 L44 79" stroke="#FFFDF5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                    <path d="M18 32 L34 40 L47 44 L66 51" stroke="#FFFDF5" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <p className={`${styles.tapPrompt} ${stage !== 'closed' ? styles.textFadeOut : ''}`}>
            ✦ &nbsp; Tap to Open &nbsp; ✦
          </p>
        </div>
      )}

      {/* ========================================================
          SCENE 3 & 4: UNFOLDED IVORY INVITATION CARD + CTA
      ======================================================== */}
      {stage === 'revealed' && (
        <div className={styles.revealedCardWrap}>
          <div className={styles.revealedCard}>
            <div className={styles.revealedInnerBorder} />

            {/* Decorative cherry blossom corners (diagonal pairing for light elegance) */}
            <div className={`${styles.cardCorner} ${styles.cornerTL}`}><CardCornerFloral /></div>
            <div className={`${styles.cardCorner} ${styles.cornerBR}`}><CardCornerFloral /></div>

            <div className={styles.cardBody}>
              {/* 1. Arabic Bismillah */}
              <div className={`${styles.seqItem} ${styles.seq1}`}>
                <div className={styles.bismillahAr}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
                <div className={styles.bismillahEn}>IN THE NAME OF ALLAH · THE MOST MERCIFUL</div>
              </div>

              {/* 2. Together With Their Families + Uniting Twin Portraits */}
              <div className={`${styles.seqItem} ${styles.seq2}`}>
                <div className={styles.ornament}>✦ &nbsp; ✦ &nbsp; ✦</div>
                <p className={styles.together}>TOGETHER WITH THEIR FAMILIES</p>
                <div className={styles.cardTwinPortraits}>
                  <div className={`${styles.cardTwinFrame} ${styles.cardTwinLeft}`}>
                    <div className={styles.cardTwinInner}>
                      <img src={groomPhoto} alt="Muhammed Sinan" className={styles.groomPortraitImg} />
                    </div>
                  </div>
                  <svg viewBox="0 0 24 22" fill="none" style={{ width: 16, height: 15, flexShrink: 0 }} aria-hidden="true">
                    <path
                      d="M12 20.5 C12 20.5 2 13.8 2 7.2 C2 4.1 4.4 2 7.2 2 C9.2 2 11 3.1 12 4.8 C13 3.1 14.8 2 16.8 2 C19.6 2 22 4.1 22 7.2 C22 13.8 12 20.5 12 20.5 Z"
                      fill="#F2C4CE"
                      stroke="#C9A84C"
                      strokeWidth="1.2"
                    />
                  </svg>
                  <div className={`${styles.cardTwinFrame} ${styles.cardTwinRight}`}>
                    <div className={styles.cardTwinInner}>
                      <img src={bridePhoto} alt="Nasleena Nasrin" className={styles.bridePortraitImg} />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Couple Names */}
              <div className={`${styles.seqItem} ${styles.seq3}`}>
                <div className={styles.names}>
                  <span className={styles.name}>Muhammed Sinan</span>
                  <span className={styles.amp}>&amp;</span>
                  <span className={styles.name}>Nasleena Nasrin</span>
                </div>
              </div>

              {/* 4. Groom and Bride Family Details */}
              <div className={`${styles.seqItem} ${styles.seq4} ${styles.familyGrid}`}>
                <div className={styles.familyCol}>
                  <span className={styles.familyRole}>SON OF</span>
                  <span className={styles.familyNames}>Mr Zubair Musliyar &amp; Mrs Sumayya</span>
                </div>
                <div className={styles.familyDivider} aria-hidden="true" />
                <div className={styles.familyCol}>
                  <span className={styles.familyRole}>DAUGHTER OF</span>
                  <span className={styles.familyNames}>Mr Jamaludheen &amp; Mrs Salma</span>
                </div>
              </div>

              {/* 5. Wedding Date & Time */}
              <div className={`${styles.seqItem} ${styles.seq5}`}>
                <p className={styles.inviteLine}>Invite You to Celebrate Their Wedding Ceremony</p>
                <div className={styles.dateBox}>
                  <span className={styles.dateMain}>SATURDAY · 05 DECEMBER 2026 · AT 01:00 PM</span>
                  <span className={styles.dateHijri}>٢٥ جمادى الآخرة ١٤٤٨ هـ</span>
                </div>
              </div>

              {/* 6. Explore Wedding Invitation Button */}
              <div className={`${styles.seqItem} ${styles.seq6}`}>
                <button
                  type="button"
                  className={styles.exploreBtn}
                  onClick={onOpen}
                  aria-label="Explore Wedding Invitation"
                >
                  ✦ &nbsp; Explore Wedding Invitation &nbsp; ✦
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
