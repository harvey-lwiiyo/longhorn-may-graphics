/* Longhorn Associates — May Week 3 Social Graphics
   5 × 1080×1080 designs
   Brand colours: red #B71C1C / deep #8B1A1A, gold #C9A84C, cream #FAF7F2, dark #0F0F0F
*/

const BRAND = {
  red: '#C0392B',
  redDeep: '#8B1A1A',
  redDark: '#6B1414',
  gold: '#C9A84C',
  goldLight: '#E6C97A',
  cream: '#FAF7F2',
  ivory: '#F3EFE8',
  dark: '#0F0F0F',
  char: '#1A1A1A',
};

const SIZE = 1080;

/* ───────────────────── shared atoms ───────────────────── */

function LogoMark({ height = 56, dark = false }) {
  // Always render the real PNG logo. `dark` swaps to a white-tinted version via CSS filter.
  return (
    <img
      src="longhorn-logo.png"
      alt="Longhorn Associates"
      style={{
        height,
        width: 'auto',
        display: 'block',
        filter: dark ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  );
}

function LogoBadge({ height = 56 }) {
  // Logo on a white pill, top-center treatment from the reference
  return (
    <div style={{
      background: '#fff',
      padding: '12px 22px',
      borderRadius: 6,
      display: 'inline-flex',
      alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    }}>
      <LogoMark height={height} />
    </div>
  );
}

function DatePill({ children, accent = BRAND.red }) {
  return (
    <div style={{
      background: accent,
      color: '#fff',
      padding: '10px 18px',
      borderRadius: 4,
      fontFamily: 'DM Mono, monospace',
      fontSize: 16,
      fontWeight: 500,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
    }}>{children}</div>
  );
}

function BottomStrip({ tone = 'red' }) {
  const bg = tone === 'red' ? BRAND.red : tone === 'darkred' ? BRAND.redDark : BRAND.dark;
  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0, bottom: 0,
      background: bg,
      padding: '20px 56px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      color: '#fff',
      fontFamily: 'DM Sans, sans-serif',
      fontSize: 18,
      fontWeight: 400,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <WhatsAppIcon size={20} />
        <span>+260 770 668 766</span>
      </div>
      <div style={{ opacity: 0.95 }}>info@longhorn-associates.com</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <FacebookIcon size={20} />
        <LinkedInIcon size={20} />
        <InstagramIcon size={20} />
      </div>
    </div>
  );
}

function WhatsAppIcon({ size = 20, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.2-.7.1s-.8.9-1 1.1c-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2.05-.4-.05-.6-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6 1.9.8 2.6.9 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.05-.2-.25-.3-.55-.4z"/>
      <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.1-1.3c1.4.8 3.1 1.3 4.9 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.2-.4-4.5-1.2l-.3-.2-3.3.9.9-3.2-.2-.3C3.8 15 3.3 13.5 3.3 12c0-4.8 3.9-8.7 8.7-8.7s8.7 3.9 8.7 8.7-3.9 8.7-8.7 8.7z"/>
    </svg>
  );
}
function FacebookIcon({ size = 20, color = '#fff' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z"/></svg>;
}
function LinkedInIcon({ size = 20, color = '#fff' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20.5 2h-17C2.7 2 2 2.7 2 3.5v17c0 .8.7 1.5 1.5 1.5h17c.8 0 1.5-.7 1.5-1.5v-17c0-.8-.7-1.5-1.5-1.5zM8 19H5V9h3v10zM6.5 7.7c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7c1 0 1.7.8 1.7 1.7s-.7 1.7-1.7 1.7zM19 19h-3v-5.3c0-1.3-.5-2-1.5-2-1.1 0-1.7.7-1.7 2V19h-3V9h2.9v1.3s.9-1.6 2.9-1.6c2.1 0 3.4 1.3 3.4 3.9V19z"/></svg>;
}
function InstagramIcon({ size = 20, color = '#fff' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill={color}/>
  </svg>;
}

/* ───────────────────── POST 01 — Morning After Mother's Day ───────────────────── */

function Post01() {
  return (
    <div style={{
      width: SIZE, height: SIZE,
      position: 'relative',
      background: BRAND.cream,
      fontFamily: 'DM Sans, sans-serif',
      overflow: 'hidden',
    }}>
      {/* Hero photo fills lower 60% */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, bottom: 0 }}>
        <image-slot
          id="post01_hero"
          shape="rect"
          placeholder="Zambian mother & child at kitchen table, warm morning light"
          style={{ width: '100%', height: '100%' }}
        ></image-slot>
        {/* warm overlay top → transparent */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, ${BRAND.cream} 0%, rgba(250,247,242,0) 22%, rgba(250,247,242,0) 70%, rgba(15,15,15,0.45) 100%)`,
        }}></div>
      </div>

      {/* Top — logo + date */}
      <div style={{ position: 'absolute', top: 56, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <LogoMark height={56} />
        <DatePill>19 May · Mon</DatePill>
      </div>

      {/* Eyebrow */}
      <div style={{ position: 'absolute', top: 168, left: 56, right: 56, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 14,
          fontFamily: 'DM Mono, monospace', fontSize: 14, letterSpacing: '0.35em',
          color: BRAND.redDeep, textTransform: 'uppercase',
        }}>
          <span style={{ width: 32, height: 1, background: BRAND.gold }}></span>
          The Morning After
          <span style={{ width: 32, height: 1, background: BRAND.gold }}></span>
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', top: 210, left: 80, right: 80, textAlign: 'center' }}>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, Playfair Display, serif',
          fontSize: 64,
          fontWeight: 500,
          color: BRAND.char,
          lineHeight: 1.08,
          letterSpacing: '-0.01em',
          textWrap: 'balance',
        }}>
          The best gift you gave her<br/>
          was <em style={{ color: BRAND.redDeep, fontWeight: 600 }}>love.</em><br/>
          The best gift she can give them<br/>
          is a <em style={{ color: BRAND.redDeep, fontWeight: 600 }}>plan.</em>
        </h1>
      </div>

      {/* Floating product card */}
      <div style={{
        position: 'absolute',
        left: '50%', bottom: 168,
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(6px)',
        padding: '22px 40px',
        borderRadius: 4,
        textAlign: 'center',
        boxShadow: '0 16px 40px rgba(15,15,15,0.18)',
        borderTop: `3px solid ${BRAND.gold}`,
      }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: '0.3em',
          color: BRAND.redDeep, textTransform: 'uppercase', marginBottom: 6,
        }}>Longhorn Education Fund</div>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: 30, fontWeight: 600, color: BRAND.char, lineHeight: 1,
        }}>
          From <span style={{ color: BRAND.redDeep }}>K100</span> a month.
        </div>
      </div>

      <BottomStrip />
    </div>
  );
}

/* ───────────────────── POST 02 — Three Parents ───────────────────── */

function Post02() {
  const parents = [
    { id: 'post02_left',   name: 'Mulenga',   role: 'Teacher · Kabwe',    placeholder: 'Zambian teacher in classroom, Kabwe' },
    { id: 'post02_center', name: 'Thandiwe',  role: 'Marketer · Lusaka',  placeholder: 'Zambian woman at laptop, Lusaka office' },
    { id: 'post02_right',  name: 'Joseph',    role: 'Miner · Kitwe',      placeholder: 'Zambian miner in workwear, Copperbelt' },
  ];
  return (
    <div style={{
      width: SIZE, height: SIZE,
      position: 'relative',
      background: BRAND.cream,
      fontFamily: 'DM Sans, sans-serif',
      overflow: 'hidden',
    }}>
      {/* Top — logo + date */}
      <div style={{ position: 'absolute', top: 56, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3 }}>
        <LogoMark height={56} />
        <DatePill>21 May · Wed</DatePill>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', top: 170, left: 56, right: 56, textAlign: 'center', zIndex: 3 }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: '0.35em',
          color: BRAND.redDeep, textTransform: 'uppercase', marginBottom: 18,
        }}>Education Fund · From K100</div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 84, fontWeight: 500, color: BRAND.char, lineHeight: 1, letterSpacing: '-0.015em',
        }}>
          Three parents.<br/>
          One <em style={{ color: BRAND.redDeep, fontWeight: 600 }}>starting point.</em>
        </h1>
      </div>

      {/* Three portraits */}
      <div style={{
        position: 'absolute',
        left: 56, right: 56, top: 470,
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
      }}>
        {parents.map((p) => (
          <div key={p.id} style={{ position: 'relative' }}>
            <div style={{ width: '100%', height: 380, position: 'relative', overflow: 'hidden', borderRadius: 2 }}>
              <image-slot
                id={p.id}
                shape="rect"
                placeholder={p.placeholder}
                style={{ width: '100%', height: '100%' }}
              ></image-slot>
              {/* dark bottom gradient for readability */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 55%, rgba(15,15,15,0.85) 100%)',
                pointerEvents: 'none',
              }}></div>
              <div style={{
                position: 'absolute', left: 18, right: 18, bottom: 16,
                color: '#fff',
              }}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontSize: 30, fontWeight: 600, lineHeight: 1, marginBottom: 4,
                }}>{p.name}</div>
                <div style={{
                  fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: BRAND.goldLight,
                }}>{p.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Connector line + K100 callout */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0, bottom: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18,
      }}>
        <div style={{ height: 1, width: 100, background: BRAND.gold }}></div>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontStyle: 'italic',
          color: BRAND.char,
        }}>
          K100 a month. Same starting line.
        </div>
        <div style={{ height: 1, width: 100, background: BRAND.gold }}></div>
      </div>

      <BottomStrip />
    </div>
  );
}

/* ───────────────────── POST 03 — Ba Chanda Speaks ───────────────────── */

function Post03() {
  return (
    <div style={{
      width: SIZE, height: SIZE,
      position: 'relative',
      background: '#1a1310',
      fontFamily: 'DM Sans, sans-serif',
      overflow: 'hidden',
    }}>
      {/* Hero photo full bleed */}
      <image-slot
        id="post03_hero"
        shape="rect"
        placeholder="Dignified older Zambian man on phone, warm lamp light, bookshelves"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      ></image-slot>
      {/* Cinematic gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          linear-gradient(to bottom, rgba(15,10,8,0.65) 0%, rgba(15,10,8,0.25) 35%, rgba(15,10,8,0.35) 65%, rgba(15,10,8,0.92) 100%),
          radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.18) 0%, transparent 55%)
        `,
      }}></div>

      {/* Top — logo (white) + series tag */}
      <div style={{ position: 'absolute', top: 56, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3 }}>
        <LogoBadge height={48} />
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: '0.3em',
            color: BRAND.goldLight, textTransform: 'uppercase', marginBottom: 6,
          }}>From Our House to Yours</div>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 16, fontStyle: 'italic',
            color: 'rgba(255,255,255,0.7)',
          }}>Week 3 · A short story</div>
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', left: 70, right: 70, bottom: 280, zIndex: 3 }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: '0.4em',
          color: BRAND.gold, textTransform: 'uppercase', marginBottom: 18,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <span style={{ width: 28, height: 1, background: BRAND.gold }}></span>
          Ba Chanda Speaks
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 82, fontWeight: 400, color: '#fff', lineHeight: 1.04,
          letterSpacing: '-0.015em',
          fontStyle: 'italic',
        }}>
          He said<br/>
          very little.<br/>
          <span style={{ fontStyle: 'normal', fontWeight: 500 }}>
            But when he <span style={{ color: BRAND.goldLight }}>spoke</span><span style={{ color: BRAND.goldLight }}>.</span>
          </span>
        </h1>
      </div>

      {/* Subtext + product mark */}
      <div style={{ position: 'absolute', left: 70, right: 70, bottom: 140, zIndex: 3 }}>
        <div style={{
          fontFamily: 'DM Sans, sans-serif', fontSize: 18, color: 'rgba(255,255,255,0.82)',
          maxWidth: 620, lineHeight: 1.5, marginBottom: 14,
        }}>
          Ba Chanda called his son.<br/>The call changed everything.
        </div>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 12, letterSpacing: '0.25em',
          color: BRAND.gold, textTransform: 'uppercase',
        }}>
          Longhorn Stock Broking · Licensed LuSE
        </div>
      </div>

      <BottomStrip tone="darkred" />
    </div>
  );
}

/* ───────────────────── POST 04 — We Are Open ───────────────────── */

function Post04() {
  const offices = [
    {
      city: 'Lusaka',
      tag: 'Head Office',
      addr1: 'Ground Floor, Gardenview',
      addr2: 'Office Park, Lagos Road,',
      addr3: 'Rhodes Park',
      tel: '+260 211 252 540',
    },
    {
      city: 'Kitwe',
      tag: 'Copperbelt',
      addr1: 'Plot 133 Independence Ave',
      addr2: 'First Floor,',
      addr3: 'New Jadis Complex',
      tel: '+260 963 375 634',
    },
    {
      city: 'Solwezi',
      tag: 'North-Western',
      addr1: 'Unit E, Second Floor, Bldg 2',
      addr2: 'ECL Business Park,',
      addr3: 'Freedom Avenue',
      tel: '+260 950 853 641',
    },
  ];
  return (
    <div style={{
      width: SIZE, height: SIZE,
      position: 'relative',
      background: BRAND.dark,
      fontFamily: 'DM Sans, sans-serif',
      overflow: 'hidden',
      color: '#fff',
    }}>
      {/* Subtle radial gold glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 30%, rgba(201,168,76,0.10) 0%, transparent 55%)',
      }}></div>

      {/* Top — logo + date */}
      <div style={{ position: 'absolute', top: 56, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3 }}>
        <LogoMark height={56} dark />
        <DatePill accent={BRAND.gold}>
          <span style={{ color: BRAND.dark }}>23 May · Fri</span>
        </DatePill>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', top: 170, left: 56, right: 56, textAlign: 'center', zIndex: 3 }}>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: '0.4em',
          color: BRAND.gold, textTransform: 'uppercase', marginBottom: 22,
          display: 'inline-flex', alignItems: 'center', gap: 14,
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: BRAND.red, boxShadow: `0 0 0 4px ${BRAND.red}33` }}></span>
          We Are Open
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 84, fontWeight: 500, color: '#fff', lineHeight: 1, letterSpacing: '-0.015em',
        }}>
          Come and<br/>
          <em style={{ color: BRAND.gold, fontWeight: 600 }}>see us.</em>
        </h1>
        <div style={{
          marginTop: 18,
          fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontStyle: 'italic',
          color: 'rgba(255,255,255,0.7)',
        }}>
          Wherever you are, we are there.
        </div>
      </div>

      {/* Three office cards */}
      <div style={{
        position: 'absolute', left: 56, right: 56, top: 580,
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
      }}>
        {offices.map((o) => (
          <div key={o.city} style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderTop: `3px solid ${BRAND.red}`,
            padding: '22px 22px 24px',
            borderRadius: 2,
            position: 'relative',
          }}>
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: '0.25em',
              color: BRAND.gold, textTransform: 'uppercase', marginBottom: 6,
            }}>{o.tag}</div>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: 38, fontWeight: 600,
              color: '#fff', lineHeight: 1, marginBottom: 14,
            }}>{o.city}</div>
            <div style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: 13, lineHeight: 1.5,
              color: 'rgba(255,255,255,0.78)', marginBottom: 12,
            }}>
              {o.addr1}<br/>{o.addr2}<br/>{o.addr3}
            </div>
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 12,
              color: BRAND.goldLight, letterSpacing: '0.05em',
              paddingTop: 10, borderTop: '1px solid rgba(201,168,76,0.18)',
            }}>{o.tel}</div>
          </div>
        ))}
      </div>

      {/* Saturday banner */}
      <div style={{
        position: 'absolute', left: 56, right: 56, bottom: 86,
        background: BRAND.red,
        padding: '14px 22px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
        borderRadius: 2,
      }}>
        <span style={{
          fontFamily: 'DM Mono, monospace', fontSize: 12, letterSpacing: '0.3em',
          color: BRAND.goldLight, textTransform: 'uppercase',
        }}>Also Open</span>
        <span style={{
          fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 500, color: '#fff',
        }}>Saturday 24 May · 08:00 – 12:00hrs</span>
      </div>

      <BottomStrip tone="darkred" />
    </div>
  );
}

/* ───────────────────── POST 05 — Workers Day ───────────────────── */

function Post05() {
  return (
    <div style={{
      width: SIZE, height: SIZE,
      position: 'relative',
      background: BRAND.redDeep,
      fontFamily: 'DM Sans, sans-serif',
      overflow: 'hidden',
      color: '#fff',
    }}>
      {/* Hero photo, low opacity / multiply */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <image-slot
          id="post05_hero"
          shape="rect"
          placeholder="Proud Zambian worker — miner, hard hat, dignified portrait"
          style={{ width: '100%', height: '100%', filter: 'grayscale(60%) contrast(1.05)' }}
        ></image-slot>
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(135deg, rgba(139,26,26,0.92) 0%, rgba(139,26,26,0.78) 45%, rgba(107,20,20,0.95) 100%)`,
          mixBlendMode: 'normal',
        }}></div>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 25% 70%, rgba(201,168,76,0.22) 0%, transparent 50%)',
        }}></div>
      </div>

      {/* Top — logo + date */}
      <div style={{ position: 'absolute', top: 56, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3 }}>
        <LogoBadge height={48} />
        <DatePill accent={BRAND.gold}>
          <span style={{ color: BRAND.redDeep }}>25 May · Sun</span>
        </DatePill>
      </div>

      {/* Zambia flag chip */}
      <div style={{
        position: 'absolute', top: 200, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 12, zIndex: 3,
      }}>
        <div style={{ display: 'flex', height: 4, width: 60, borderRadius: 1, overflow: 'hidden' }}>
          <div style={{ flex: 1, background: '#1A8B3F' }}></div>
          <div style={{ flex: 1, background: '#C8102E' }}></div>
          <div style={{ flex: 1, background: '#1A1A1A' }}></div>
          <div style={{ flex: 1, background: '#F37021' }}></div>
        </div>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: '0.4em',
          color: BRAND.goldLight, textTransform: 'uppercase',
        }}>Workers Day · 2026</div>
        <div style={{ display: 'flex', height: 4, width: 60, borderRadius: 1, overflow: 'hidden' }}>
          <div style={{ flex: 1, background: '#1A8B3F' }}></div>
          <div style={{ flex: 1, background: '#C8102E' }}></div>
          <div style={{ flex: 1, background: '#1A1A1A' }}></div>
          <div style={{ flex: 1, background: '#F37021' }}></div>
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', top: 270, left: 56, right: 56, textAlign: 'center', zIndex: 3 }}>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 110, fontWeight: 600, color: '#fff', lineHeight: 0.96,
          letterSpacing: '-0.02em',
          textShadow: '0 4px 30px rgba(0,0,0,0.25)',
        }}>
          Happy<br/>
          <span style={{ color: BRAND.goldLight, fontStyle: 'italic', fontWeight: 500 }}>Workers Day,</span><br/>
          Zambia.
        </h1>
      </div>

      {/* Subtext */}
      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 230, textAlign: 'center', zIndex: 3 }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontStyle: 'italic',
          color: '#fff', lineHeight: 1.4, opacity: 0.95, textWrap: 'balance',
        }}>
          Your labour built this country.<br/>
          Let Longhorn make it grow.
        </div>
      </div>

      {/* Footer city line */}
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 110, textAlign: 'center', zIndex: 3 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 18,
          fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: '0.3em',
          color: BRAND.goldLight, textTransform: 'uppercase',
          paddingTop: 18, borderTop: '1px solid rgba(201,168,76,0.35)',
        }}>
          <span>Lusaka</span>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: BRAND.gold }}></span>
          <span>Kitwe</span>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: BRAND.gold }}></span>
          <span>Solwezi</span>
        </div>
      </div>

      <BottomStrip tone="darkred" />
    </div>
  );
}

Object.assign(window, { Post01, Post02, Post03, Post04, Post05 });
