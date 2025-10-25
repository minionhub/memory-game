export default function Header({ turns, resetGame }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h1 className="text-3xl font-bold">Memory Game</h1>
      <div className="flex items-center gap-4">
        <span className="text-lg font-semibold">Turns: {turns}</span>
        <button
          onClick={resetGame}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          New Game
        </button>
      </div>
    </div>
  );
}