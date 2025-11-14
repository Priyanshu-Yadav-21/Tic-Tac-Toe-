import { useState } from "react";

export default function Player({initialName, symbol, isActive}) {
    const [playerName, setPlayerName] = useState(initialName)
    const [isediting, setIsEditing] = useState(false);

    function handleClick() {
        setIsEditing((editing) => !editing);
    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    let editablePlayername = <span className="player-name">{playerName}</span>

    if(isediting) {
        editablePlayername = <input type="text" required value={playerName} onChange={handleChange}/>;
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {editablePlayername}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleClick}>{isediting ? "Save" : "Edit"}</button>
        </li>
    );
} 