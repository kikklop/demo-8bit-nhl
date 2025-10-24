import React, { useState, useEffect } from 'react';
import Profile from './Profile';

const Dashboard = ({ username, onLogout }) => {
  const [activeTab, setActiveTab] = useState('games');
  const [balance, setBalance] = useState(1000);
  const [games, setGames] = useState([]);
  const [bets, setBets] = useState({});

  // Mock NHL games data
  useEffect(() => {
    const mockGames = [
      {
        id: 1,
        homeTeam: 'BRUINS',
        awayTeam: 'RANGERS',
        homeOdds: 1.85,
        awayOdds: 2.10,
        time: '20:00',
        date: '2024-10-24',
        status: 'UPCOMING'
      },
      {
        id: 2,
        homeTeam: 'LEAFS',
        awayTeam: 'HABS',
        homeOdds: 1.75,
        awayOdds: 2.25,
        time: '19:30',
        date: '2024-10-24',
        status: 'UPCOMING'
      },
      {
        id: 3,
        homeTeam: 'OILERS',
        awayTeam: 'FLAMES',
        homeOdds: 1.95,
        awayOdds: 1.95,
        time: '22:00',
        date: '2024-10-24',
        status: 'UPCOMING'
      },
      {
        id: 4,
        homeTeam: 'LIGHTNING',
        awayTeam: 'PANTHERS',
        homeOdds: 2.05,
        awayOdds: 1.80,
        time: '19:00',
        date: '2024-10-24',
        status: 'LIVE'
      }
    ];
    setGames(mockGames);
  }, []);

  const placeBet = (gameId, team, odds, amount = 50) => {
    if (balance >= amount) {
      setBalance(prev => prev - amount);
      setBets(prev => ({
        ...prev,
        [gameId]: { team, odds, amount, potential: amount * odds }
      }));
    }
  };

  const GameCard = ({ game }) => {
    const bet = bets[game.id];
    
    return (
      <div className="game-card">
        <div className="game-header">
          <span className="text-small" style={{ color: game.status === 'LIVE' ? '#ff0000' : '#ffff00' }}>
            {game.status === 'LIVE' ? '● LIVE' : `${game.time} ${game.date}`}
          </span>
          {game.status === 'LIVE' && <span className="blink text-small">LIVE</span>}
        </div>
        
        <div className="teams">
          <div className="team">
            <div className="text-8bit" style={{ fontSize: '14px', marginBottom: '8px' }}>
              {game.awayTeam}
            </div>
            <div className="text-small" style={{ color: '#888' }}>
              {game.awayOdds}x
            </div>
          </div>
          
          <div className="vs">VS</div>
          
          <div className="team">
            <div className="text-8bit" style={{ fontSize: '14px', marginBottom: '8px' }}>
              {game.homeTeam}
            </div>
            <div className="text-small" style={{ color: '#888' }}>
              {game.homeOdds}x
            </div>
          </div>
        </div>
        
        {bet ? (
          <div style={{ textAlign: 'center', padding: '16px', border: '2px solid #ffff00', background: 'rgba(255, 255, 0, 0.1)' }}>
            <div className="text-small" style={{ color: '#ffff00' }}>
              BET PLACED: {bet.team}
            </div>
            <div className="text-small" style={{ color: '#ffff00', marginTop: '4px' }}>
              ${bet.amount} → ${bet.potential.toFixed(2)}
            </div>
          </div>
        ) : (
          <div className="betting-options">
            <button 
              className="btn-8bit btn-secondary bet-btn"
              onClick={() => placeBet(game.id, game.awayTeam, game.awayOdds)}
              disabled={balance < 50}
            >
              BET {game.awayTeam}
            </button>
            <button 
              className="btn-8bit btn-secondary bet-btn"
              onClick={() => placeBet(game.id, game.homeTeam, game.homeOdds)}
              disabled={balance < 50}
            >
              BET {game.homeTeam}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="dashboard scanlines">
      <div className="container-8bit" style={{ margin: '0 0 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="text-title" style={{ fontSize: '20px', margin: '0' }}>
              PLAYER: {username}
            </h1>
            <div className="text-subtitle" style={{ fontSize: '14px', margin: '8px 0 0 0' }}>
              BALANCE: ${balance}
            </div>
          </div>
          <button 
            className="btn-8bit btn-danger"
            onClick={onLogout}
          >
            QUIT GAME
          </button>
        </div>
      </div>
      
      <div className="container-8bit" style={{ margin: '0' }}>
        {/* Navigation Tabs */}
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'games' ? 'active' : ''}`}
            onClick={() => setActiveTab('games')}
          >
            GAMES
          </button>
          <button 
            className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            PROFILE
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'games' ? (
          <>
            <h2 className="text-subtitle glow">NHL GAMES TODAY</h2>
            
            <div className="games-grid">
              {games.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
            
            {Object.keys(bets).length > 0 && (
              <div style={{ marginTop: '32px', padding: '16px', border: '3px solid #ffff00', background: 'rgba(255, 255, 0, 0.1)' }}>
                <h3 className="text-subtitle" style={{ fontSize: '14px', color: '#ffff00' }}>
                  ACTIVE BETS: {Object.keys(bets).length}
                </h3>
                <div className="text-small" style={{ color: '#ffff00', marginTop: '8px' }}>
                  POTENTIAL WINNINGS: ${Object.values(bets).reduce((sum, bet) => sum + bet.potential, 0).toFixed(2)}
                </div>
              </div>
            )}
            
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <p className="text-small blink">
                GOOD LUCK, PLAYER! <span style={{ color: '#ff0000' }}>♠</span>
              </p>
            </div>
          </>
        ) : (
          <Profile 
            username={username} 
            stats={{
              gamesPlayed: Object.keys(bets).length + 12,
              wins: 7,
              losses: Object.keys(bets).length + 5,
              totalBets: 1000 - balance + 1450,
              winRate: 58
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
