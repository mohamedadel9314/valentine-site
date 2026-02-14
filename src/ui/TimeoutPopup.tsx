type Props = {
  imageSrc: string;
  onYes: () => void;
  onClose: () => void;
};

export default function TimeoutPopup({
  imageSrc,
  onYes,
  onClose,
}: Props) {
  return (
    <div className="overlay">
      <div className="popupCard">
        <img className="popupImg" src={imageSrc} alt="Popup meme" />

        <div className="popupTitle">You've been quiet... 🥺</div>
        <div className="popupText">
          30 seconds have passed without any button being pressed!
          <br />
          <span className="pink">
            The "Yes" button is waiting... 💘
          </span>
        </div>

        <button className="popupYes" onClick={onYes}>
          Okay, YES! 💖
        </button>

        <button className="popupGhost" onClick={onClose}>
          I'M STILL THINKING...
        </button>
      </div>
    </div>
  );
}
