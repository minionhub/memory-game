export default function Card({ card, handleChoice, flipped }) {
  const handleClick = () => {
    if (!flipped) handleChoice(card);
  };

  return (
    <div className={`card ${flipped ? 'flipped' : ''}`} onClick={handleClick}>
      <div className="card-inner relative w-20 h-20 sm:w-24 sm:h-24 cursor-pointer">
        <div className="card-front flex items-center justify-center bg-blue-500 text-white text-3xl rounded-lg">
          {card.src}
        </div>
        <div className="card-back flex items-center justify-center bg-gray-200 rounded-lg border border-gray-400">
          ❓
        </div>
      </div>
    </div>
  );
}