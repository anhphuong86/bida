import React, { useState, useEffect } from 'react';
import { BilliardsManager } from './components/BilliardsManager';
import { RefereeAI } from './components/RefereeAI';
import { PlayersManager } from './components/PlayersManager';
import { ShieldCheckIcon, TableCellsIcon, UserGroupIcon } from './components/Icons';
import { Table, Player, Match } from './types';
import { INITIAL_PLAYERS } from './constants';

type View = 'billiards' | 'players' | 'gemini';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<View>('billiards');
    
    // Global state management
    const [tables, setTables] = useState<Table[]>([]);
    const [players, setPlayers] = useState<Player[]>([]);
    const [matches, setMatches] = useState<Match[]>([]);

    // Load state from localStorage on initial render
    useEffect(() => {
        try {
            const savedTables = localStorage.getItem('billiards_tables');
            const savedPlayers = localStorage.getItem('billiards_players');
            const savedMatches = localStorage.getItem('billiards_matches');

            if (savedTables) {
                setTables(JSON.parse(savedTables));
            } else {
                 const initialTables: Table[] = Array.from({ length: 12 }, (_, i) => ({
                    id: i + 1, status: 'available', startTime: null, services: [], elapsedSeconds: 0, betInfo: null,
                }));
                setTables(initialTables);
            }

            if (savedPlayers) {
                setPlayers(JSON.parse(savedPlayers));
            } else {
                setPlayers(INITIAL_PLAYERS);
            }

            if (savedMatches) {
                setMatches(JSON.parse(savedMatches));
            }

        } catch (error) {
            console.error("Failed to load state from localStorage", error);
        }
    }, []);

    // Save state to localStorage whenever it changes
    useEffect(() => {
        try {
            if(tables.length > 0) localStorage.setItem('billiards_tables', JSON.stringify(tables));
            if(players.length > 0) localStorage.setItem('billiards_players', JSON.stringify(players));
            if(matches.length > 0) localStorage.setItem('billiards_matches', JSON.stringify(matches));
        } catch (error) {
            console.error("Failed to save state to localStorage", error);
        }
    }, [tables, players, matches]);


    const NavButton = ({ view, label, icon }: { view: View; label: string; icon: React.ReactNode }) => (
        <button
            onClick={() => setActiveView(view)}
            className={`flex items-center justify-center w-full sm:w-auto px-4 py-3 sm:px-6 sm:py-3 text-sm sm:text-base font-medium rounded-lg transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                activeView === view
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
        >
            {icon}
            <span className="ml-2">{label}</span>
        </button>
    );

    return (
        <div className="bg-stone-100 min-h-screen font-sans text-gray-800">
            <div className="container mx-auto p-4 md:p-8 max-w-7xl">
                <header className="mb-6 text-center">
                    <h1 className="text-4xl font-bold text-blue-800 tracking-tight">
                        Quản Lý CLB Bida Chuyên Nghiệp
                    </h1>
                    <p className="text-gray-600 mt-2">Hệ Thống Quản Lý Toàn Diện và Trọng Tài AI Của Bạn</p>
                </header>

                <nav className="flex justify-center p-2 mb-6 bg-gray-200 rounded-lg shadow-inner">
                    <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2 bg-white p-1 rounded-lg">
                       <NavButton view="billiards" label="Quản Lý CLB" icon={<TableCellsIcon />} />
                       <NavButton view="players" label="Hội Viên" icon={<UserGroupIcon />} />
                       <NavButton view="gemini" label="Trọng Tài AI" icon={<ShieldCheckIcon />} />
                    </div>
                </nav>

                <main>
                    {activeView === 'billiards' && <BilliardsManager tables={tables} setTables={setTables} players={players} setMatches={setMatches} />}
                    {activeView === 'players' && <PlayersManager players={players} setPlayers={setPlayers} matches={matches} />}
                    {activeView === 'gemini' && <RefereeAI />}
                </main>
            </div>
        </div>
    );
};

export default App;
