type Props = {
  imageSrc: string;
  onYes: () => void;
  onThinking: () => void;
};

export default function FiveTriesPopup({
  imageSrc,
  onYes,
  onThinking,
}: Props) {
  return (
    <div className="overlay">
      <div className="popupCard">
        <img className="popupImg" src={imageSrc} alt="Sticker" />

        <div className="popupTitle">Wait a second… 😂</div>
        <div className="popupText italic">
          “Before you click ‘No’ again… think about it.
          <br />
          Is this really what you want?” 🥺
        </div>

        <button className="popupYes" onClick={onYes}>
          Okay, YES! 💖
        </button>

        <button className="popupGhost" onClick={onThinking}>
          I’M STILL THINKING…
        </button>
      </div>
    </div>
  );
}
