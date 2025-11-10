import { Service, Player } from './types';

export const PRICE_PER_HOUR: number = 60000;
export const TOTAL_TABLES: number = 12;

export const AVAILABLE_SERVICES: Service[] = [
    { id: 1, name: 'Coca-Cola', price: 15000 },
    { id: 2, name: 'Sting', price: 15000 },
    { id: 3, name: 'Nước Suối', price: 10000 },
    { id: 4, name: 'Bia Tiger', price: 20000 },
    { id: 5, name: 'Khăn Lạnh', price: 2000 },
];

export const COMMON_BETS = [
    'Người thua trả tiền giờ',
    'Cược chầu',
    'Kèo tiền mặt',
    'Khác',
];

export const VEO_LOADING_MESSAGES = [
    "Warming up the digital canvas...",
    "Teaching pixels to dance...",
    "Generating a cinematic masterpiece...",
    "Rendering your vision into reality...",
    "This can take a few minutes, hang tight!",
    "Composing the final scenes...",
];

export const AVATAR_URL = "https://storage.googleapis.com/aistudio-marketplace-public-assets/billiards_manager_ai_referee/avatar_";

export const INITIAL_PLAYERS: Player[] = [
    { id: 'p1', name: 'Dương Quốc Hoàng', fargoRate: 725, avatar: `${AVATAR_URL}1.png` },
    { id: 'p2', name: 'Nguyễn Anh Tuấn', fargoRate: 705, avatar: `${AVATAR_URL}2.png` },
    { id: 'p3', name: 'Lường Đức Thiện', fargoRate: 680, avatar: `${AVATAR_URL}3.png` },
    { id: 'p4', name: 'Phạm Phương Nam', fargoRate: 690, avatar: `${AVATAR_URL}4.png` },
];