import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from "lucide-react";
import { createPageUrl } from '@/utils';
import { playTapSound, playThudSound } from '@/components/SoundUtils';
import { useNavigate } from 'react-router-dom';
import {
  PAPER_BG, LETTER, INK, MUTED_2, MUTED_3, MICRO, DASHED, WAX_ROSE, HINT_BLUE,
  CARD_SHADOW, EASE_ARRAY, SERIF, SANS, MONO, enter,
} from '@/components/paperTheme';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const YEAR_MIN = 2018;
const YEAR_MAX = 2026;
const ANSWER = { month: 9, day: 20, year: 2022 }; // Oct 20, 2022

const daysIn = (month, year) => new Date(year, month + 1, 0).getDate();

const ITEM_H = 40;
const VISIBLE = 5; // rows shown in each wheel

// iOS-style vertical picker column: scroll / flick, snaps to the centre row.
function WheelColumn({ label, items, index, onChange, width }) {
  const ref = useRef(null);
  const settle = useRef(null);
  const [live, setLive] = useState(index);

  // Keep scroll position in sync when the value changes from outside
  // (e.g. day clamped from 31 to 30 after a month change).
  useEffect(() => {
    const el = ref.current;
    if (el && Math.round(el.scrollTop / ITEM_H) !== index) {
      el.scrollTop = index * ITEM_H;
    }
    setLive(index);
  }, [index, items.length]);

  useEffect(() => () => clearTimeout(settle.current), []);

  const handleScroll = () => {
    const el = ref.current;
    const i = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / ITEM_H)));
    setLive(i);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => { if (i !== index) onChange(i); }, 90);
  };

  const pad = ((VISIBLE - 1) / 2) * ITEM_H;
  const fade = 'linear-gradient(to bottom, transparent 0, #000 38%, #000 62%, transparent 100%)';

  return (
    <div style={{ width, flexShrink: 0 }}>
      <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '.14em', color: MICRO, textAlign: 'center', marginBottom: 6 }}>
        {label}
      </div>
      <div
        ref={ref}
        role="listbox"
        aria-label={label}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const next = Math.max(0, Math.min(items.length - 1, index + (e.key === 'ArrowDown' ? 1 : -1)));
            ref.current.scrollTo({ top: next * ITEM_H, behavior: 'smooth' });
          }
        }}
        className="l26-wheel"
        style={{
          height: ITEM_H * VISIBLE, overflowY: 'scroll', scrollSnapType: 'y mandatory',
          WebkitMaskImage: fade, maskImage: fade, outline: 'none',
          overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch',
        }}
      >
        <div style={{ height: pad }} />
        {items.map((it, i) => {
          const d = Math.abs(i - live);
          return (
            <div
              key={it}
              role="option"
              aria-selected={i === live}
              onClick={() => ref.current.scrollTo({ top: i * ITEM_H, behavior: 'smooth' })}
              style={{
                height: ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center',
                scrollSnapAlign: 'center', cursor: 'pointer', userSelect: 'none',
                fontFamily: SERIF, fontSize: d === 0 ? 28 : 22, color: d === 0 ? INK : MUTED_2,
                opacity: d === 0 ? 1 : d === 1 ? 0.7 : 0.4,
                transition: 'font-size .15s, color .15s, opacity .15s',
              }}
            >
              {it}
            </div>
          );
        })}
        <div style={{ height: pad }} />
      </div>
    </div>
  );
}

const MONTH_ITEMS = MONTHS;
const YEAR_ITEMS = Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => YEAR_MIN + i);

export default function Index() {
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(1);
  const [year, setYear] = useState(YEAR_MAX);
  const [showHint, setShowHint] = useState(false);
  const [showSuperHint, setShowSuperHint] = useState(false);
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const navigate = useNavigate();
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleUnlock = () => {
    if (isUnlocking) return;
    if (month === ANSWER.month && day === ANSWER.day && year === ANSWER.year) {
      sessionStorage.setItem('bushy_meme_unlocked', 'true');
      setIsUnlocking(true);
      timers.current.push(
        setTimeout(playThudSound, 260),
        setTimeout(() => setLeaving(true), 1100),
        setTimeout(() => {
          navigate(createPageUrl('Soundtrack'));
        }, 1500)
      );
    } else {
      setError(true);
      timers.current.push(setTimeout(() => setError(false), 500));
    }
  };

  const maxDay = daysIn(month, year);
  const dayItems = Array.from({ length: maxDay }, (_, i) => i + 1);
  const changeMonth = (m) => { setMonth(m); setDay((d) => Math.min(d, daysIn(m, year))); };
  const changeYear = (y) => { setYear(y); setDay((d) => Math.min(d, daysIn(month, y))); };

  return (
    <div style={{ minHeight: '100vh', background: PAPER_BG, color: INK, fontFamily: SANS, overflow: 'hidden' }}>
      <motion.div
        animate={leaving ? { opacity: 0, scale: 1.08, y: -20 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ opacity: { duration: 0.4 }, default: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '96px 30px 40px', boxSizing: 'border-box', maxWidth: 440, margin: '0 auto',
        }}
      >
        {/* Wax seal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            width: 74, height: 74, borderRadius: '50%', background: WAX_ROSE,
            boxShadow: 'inset 0 0 0 6px rgba(255,255,255,.2), 0 10px 20px -8px rgba(150,50,70,.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'l26pulse 2.5s ease-in-out infinite',
          }}
        >
          <Heart size={30} color="#fff" fill="#fff" strokeWidth={0} />
        </motion.div>

        <motion.h1
          {...enter(0.1, 0.6)}
          style={{
            fontFamily: SERIF, fontWeight: 400, fontSize: 40, lineHeight: 1.05,
            textAlign: 'center', marginTop: 22, letterSpacing: '-.01em',
          }}
        >
          Bushy & Meme 2026
        </motion.h1>

        {/* Letter card */}
        <motion.div {...enter(0.25, 0.6)} style={{ position: 'relative', width: '100%', marginTop: 28 }}>
          <motion.div
            animate={error ? { x: [0, -7, 6, -4, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{
              position: 'relative', backgroundColor: LETTER,
              backgroundImage: 'repeating-linear-gradient(to bottom,transparent 0 33px,rgba(120,100,150,.08) 33px 34px)',
              borderRadius: 8, padding: '26px 24px 30px', boxShadow: CARD_SHADOW, rotate: -1,
            }}
          >
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '.1em', color: MICRO }}>QUESTION No. 01</div>
            <p style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 25, lineHeight: 1.3, marginTop: 10, textWrap: 'pretty' }}>
              When is our anniversary?
            </p>
            <div style={{
              position: 'relative', marginTop: 18, paddingBottom: 6,
              borderBottom: `1.5px dashed ${error ? WAX_ROSE : DASHED}`, transition: 'border-color .2s',
            }}>
              {/* Centre selection band */}
              <div style={{
                position: 'absolute', left: 0, right: 0, top: 22 + ITEM_H * 2, height: ITEM_H,
                borderRadius: 10, background: 'rgba(214,120,140,.10)',
                boxShadow: 'inset 0 0 0 1px rgba(214,120,140,.25)', pointerEvents: 'none',
              }} />
              <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                <WheelColumn label="MONTH" items={MONTH_ITEMS} index={month} onChange={changeMonth} width="34%" />
                <WheelColumn label="DAY" items={dayItems} index={day - 1} onChange={(i) => setDay(i + 1)} width="26%" />
                <WheelColumn label="YEAR" items={YEAR_ITEMS} index={year - YEAR_MIN} onChange={(i) => changeYear(YEAR_MIN + i)} width="36%" />
              </div>
            </div>
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ textAlign: 'center', marginTop: 12, fontSize: 14, fontWeight: 600, color: WAX_ROSE }}
                >
                  Not quite—try again 💙
                </motion.p>
              )}
            </AnimatePresence>

            {/* Unlock stamp */}
            {isUnlocking && (
              <div style={{
                position: 'absolute', left: '50%', top: '50%', width: 132, height: 132, borderRadius: '50%',
                background: WAX_ROSE,
                boxShadow: 'inset 0 0 0 9px rgba(255,255,255,.18), 0 18px 30px -10px rgba(150,50,70,.6)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff',
                animation: 'l26stamp .55s cubic-bezier(.3,.7,.3,1) both', pointerEvents: 'none',
              }}>
                <Heart size={38} color="#fff" fill="#fff" strokeWidth={0} />
                <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '.2em', marginTop: 6 }}>UNLOCKED</div>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Unlock button */}
        <motion.button
          {...enter(0.4, 0.6)}
          whileTap={{ scale: 0.97 }}
          onClick={() => { playTapSound(); handleUnlock(); }}
          style={{
            position: 'relative', width: '100%', height: 56, marginTop: 26, borderRadius: 99, border: 'none',
            background: INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: SANS, fontWeight: 600, fontSize: 17, cursor: 'pointer', overflow: 'hidden',
            boxShadow: '0 14px 26px -14px rgba(59,52,80,.7)', WebkitTapHighlightColor: 'transparent',
          }}
        >
          <span style={{
            position: 'absolute', top: 0, bottom: 0, left: 0, width: '40%',
            background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent)',
            animation: 'l26sheen 3.2s ease-in-out infinite',
          }} />
          <span style={{ position: 'relative' }}>Unlock</span>
        </motion.button>

        {/* Hints */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          marginTop: 18, minHeight: 44,
        }}>
          {!showHint ? (
            <button
              onClick={() => { playTapSound(); setShowHint(true); }}
              style={{
                fontFamily: SANS, fontSize: 13, color: MUTED_2, background: 'none', border: 'none',
                padding: '8px 16px', minHeight: 44, cursor: 'pointer',
              }}
            >
              Show hint
            </button>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE_ARRAY }}
                style={{ position: 'relative', fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, color: HINT_BLUE }}
              >
                think autumn 🍂
                <span style={{
                  position: 'absolute', left: 0, bottom: 2, height: 1.5, background: HINT_BLUE,
                  animation: 'l26draw .6s .2s both',
                }} />
              </motion.div>

              {!showSuperHint && (
                <motion.button
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.3, ease: EASE_ARRAY }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { playTapSound(); setShowSuperHint(true); }}
                  style={{ background: 'none', border: 'none', padding: '6px 0', cursor: 'pointer', fontFamily: SANS }}
                >
                  <span style={{
                    display: 'block', fontSize: 12, fontWeight: 600, color: MUTED_3,
                    padding: '7px 14px', borderRadius: 99, border: `1px dashed ${DASHED}`,
                  }}>
                    Super hint 🤫
                  </span>
                </motion.button>
              )}

              {showSuperHint && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: EASE_ARRAY }}
                  style={{
                    background: LETTER, borderRadius: 6, padding: '14px 18px', rotate: 1.5,
                    boxShadow: '0 12px 24px -16px rgba(70,50,90,.5)',
                    display: 'flex', gap: 10, alignItems: 'flex-start',
                  }}
                >
                  <motion.span
                    animate={{ rotate: [0, 14, -8, 14, 0] }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    style={{ fontSize: 18, display: 'inline-block' }}
                  >
                    👋
                  </motion.span>
                  <div>
                    <p style={{ fontFamily: SERIF, fontSize: 19, lineHeight: 1.3 }}>Spooky season, a few years back...</p>
                    <p style={{ fontSize: 12, color: MUTED_2, marginTop: 3 }}>You know this one! 💙</p>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
