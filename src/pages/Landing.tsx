import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import TimeoutPopup from "../ui/TimeoutPopup";
import FiveTriesPopup from "../ui/FiveTriesPopup";

const herName = "Hanouda";
const myName = "Mohamed";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function Landing() {
  const navigate = useNavigate();

  const noZoneRef = useRef<HTMLDivElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const inactivityTimerRef = useRef<number | null>(null);

  const [showTimeoutPopup, setShowTimeoutPopup] = useState(false);
  const [showNoPopup, setShowNoPopup] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [caption, setCaption] = useState("Nice try 😌");

  const captions = useMemo(
    () => [
      "Nice try 😌",
      "That button has anxiety 😭",
      "Plot twist: you meant Yes 😏",
      "Nope, can’t catch me 🏃‍♀️",
      "This is cardio for your mouse 🐭",
    ],
    []
  );

  // =============================
  // 10 Seconds Timeout Popup (Sticker)
  // =============================
  const startInactivityTimer = () => {
    if (inactivityTimerRef.current)
      window.clearTimeout(inactivityTimerRef.current);

    inactivityTimerRef.current = window.setTimeout(() => {
      setShowTimeoutPopup(true);
    }, 10000); // 10 seconds
  };

  useEffect(() => {
    startInactivityTimer();
    return () => {
      if (inactivityTimerRef.current)
        window.clearTimeout(inactivityTimerRef.current);
    };
  }, []);

  // =============================
  // Initial No position
  // =============================
  useEffect(() => {
    const zone = noZoneRef.current;
    const btn = noBtnRef.current;
    if (!zone || !btn) return;

    requestAnimationFrame(() => {
      const c = zone.getBoundingClientRect();
      const b = btn.getBoundingClientRect();

      setNoPos({
        x: (c.width - b.width) / 2,
        y: (c.height - b.height) / 2,
      });
    });
  }, []);

  // =============================
  // Move No button
  // =============================
  const moveNoRandomly = () => {
    const zone = noZoneRef.current;
    const btn = noBtnRef.current;
    if (!zone || !btn) return;

    const c = zone.getBoundingClientRect();
    const b = btn.getBoundingClientRect();

    const pad = 10;
    const maxX = c.width - b.width - pad;
    const maxY = c.height - b.height - pad;

    const nextX = rand(pad, maxX);
    const nextY = rand(pad, maxY);

    setNoPos({ x: nextX, y: nextY });
    setCaption(captions[Math.floor(Math.random() * captions.length)]);
  };

  // =============================
  // Yes click
  // =============================
  const handleYes = () => {
    startInactivityTimer();
    navigate("/yay");
  };

  // =============================
  // No click → show meme popup
  // =============================
  const handleNoClick = () => {
    startInactivityTimer();
    setShowNoPopup(true);
  };

  return (
    <div className="page">
      <div className="card">
        <div className="title">
          Will you be my Valentine, {herName}? 💘
        </div>
        <div className="subtitle">
          From {myName} with love and chaos 😌
        </div>

        <div className="btnRow">
          <button className="btn btnYes" onClick={handleYes}>
            Yes 💖
          </button>

          <div className="noZone" ref={noZoneRef}>
            <button
              ref={noBtnRef}
              className="btn btnNo"
              style={{
                position: "absolute",
                left: noPos.x,
                top: noPos.y,
              }}
              onMouseEnter={moveNoRandomly}
              onClick={handleNoClick}
            >
              No 🙅‍♀️
            </button>
          </div>
        </div>

        <div className="hint">
          <span className="pill">{caption}</span>
        </div>
      </div>

      {/* Popup when No clicked (meme) */}
      {showNoPopup && (
        <FiveTriesPopup
          imageSrc="/assets/meme.jpg"
          onYes={() => navigate("/yay")}
          onThinking={() => {
            setShowNoPopup(false);
            moveNoRandomly();
            startInactivityTimer();
          }}
        />
      )}

      {/* Popup after 10 seconds (sticker) */}
      {showTimeoutPopup && (
        <TimeoutPopup
          imageSrc="/assets/sticker.jpg"
          onYes={() => navigate("/yay")}
          onClose={() => {
            setShowTimeoutPopup(false);
            startInactivityTimer();
          }}
        />
      )}
    </div>
  );
}
