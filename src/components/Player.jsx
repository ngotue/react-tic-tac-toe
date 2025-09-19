import { useState } from "react";

export default function Player({
  defaultName,
  symbol,
  isActive,
  onPlayerNameChange,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(defaultName);

  const handleNameChange = (event) => {
    setPlayerName(event.target.value);
  };

  const nameDisplay = isEditing ? (
    <input value={playerName} onChange={handleNameChange} required />
  ) : (
    <span className="player-name">{playerName}</span>
  );
  const buttonLabel = isEditing ? "Save" : "Edit";

  const toggleEdit = () => {
    if (isEditing) {
      onPlayerNameChange(symbol, playerName);
    }
    setIsEditing((editing) => !editing);
  };
  return (
    <li className={isActive && "active"}>
      <span className="player">
        {nameDisplay}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={toggleEdit}>{buttonLabel}</button>
    </li>
  );
}
