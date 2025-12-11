// Mock database for Vercel deployment (no persistence)
interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  balance: number;
}

interface Game {
  id: number;
  user_id: number;
  game_type: string;
  bet: number;
  result: string;
  win: number;
}

let users: User[] = [];
let games: Game[] = [];
let userIdCounter = 1;
let gameIdCounter = 1;

export const dbGet = async (sql: string, params?: any[]): Promise<any> => {
  // Mock implementation
  if (sql.includes('SELECT * FROM users WHERE email = ?')) {
    return users.find(u => u.email === params?.[0]);
  }
  return null;
};

export const dbAll = async (sql: string, params?: any[]): Promise<any[]> => {
  // Mock
  return [];
};

export const dbRun = async (sql: string, ...params: any[]): Promise<void> => {
  // Mock insert
  if (sql.includes('INSERT INTO users')) {
    const [username, email, password] = params;
    users.push({ id: userIdCounter++, username, email, password, balance: 1000 });
  }
};

export default null;