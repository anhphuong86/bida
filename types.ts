// types.ts
export type TableStatus = 'available' | 'in-use' | 'reserved';

export interface Service {
    id: number;
    name: string;
    price: number;
}

export interface Player {
    id: string;
    name: string;
    fargoRate: number;
    avatar: string; // URL or identifier for avatar
}

export interface BetInfo {
    player1: Player;
    player2: Player;
    score1: number;
    score2: number;
    raceTo1: number;
    raceTo2: number;
    ballHandicap?: {
        player: 1 | 2;
        ball: number;
    };
    betType: string;
    betDetails: string;
    activePlayer: 1 | 2;
}

export interface Match {
    id: string;
    date: number; // timestamp
    player1: Player;
    player2: Player;
    score1: number;
    score2: number;
    raceTo1: number;
    raceTo2: number;
    ballHandicap?: BetInfo['ballHandicap'];
    betType: string;
    betDetails: string;
    winnerId: string | null;
}

export interface Table {
    id: number;
    status: TableStatus;
    startTime: number | null;
    services: Service[];
    elapsedSeconds: number;
    betInfo: BetInfo | null;
}

export interface GroundingChunk {
    web?: {
        uri: string;
        title: string;
    };
    maps?: {
        uri: string;
        title: string;
        placeAnswerSources?: {
            reviewSnippets: {
                uri: string;
                text: string;
            }[];
        }
    };
}