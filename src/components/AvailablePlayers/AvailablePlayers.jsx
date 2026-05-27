import React from "react";
import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({ players, coin, setCoin, selectedPlayer, setSelectedPlayer }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8 mb-32">
      {players.map((player, index) => (
        <PlayerCard 
          key={player.id}
          player={player}  
          coin={coin} 
          setCoin={setCoin}
          selectedPlayer={selectedPlayer} 
          setSelectedPlayer={setSelectedPlayer}
          index={index}
        />
      ))}
    </div>
  );
};

export default AvailablePlayers;
