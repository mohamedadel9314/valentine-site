import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useNavigate } from "react-router-dom";

export default function YayPage() {
  const navigate = useNavigate();
  const [momentText, setMomentText] = useState("");

  useEffect(() => {
    const now = new Date();
    const date = now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMomentText(`${date} - ${time}`);
  }, []);

  return (
    <div className="page yayBg">
      <Confetti />

      <div className="card yayCard">
        <img className="yayImg" src="/assets/our1.jpg" alt="Our moment" />

        <div className="yayTitle">YAAAY! 💖</div>
        <div className="yaySub">Now you owe me a date 😌</div>

        <div className="momentBox">
          <div className="momentHeader">MOMENT RECORDED</div>
          <div className="momentText">{momentText}</div>
        </div>

        <div className="tinyNote">
          Screenshot this and send it to me. I’ll be waiting with a big smile.
        </div>

        <button className="linkBtn" onClick={() => navigate("/")}>
          RESTART ADVENTURE
        </button>
      </div>
    </div>
  );
}
