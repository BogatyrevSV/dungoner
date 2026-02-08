// API endpoints
export const API = {
  BASE_URL: process.env.API_URL || 'http://localhost:3001',
  HEALTH: '/health',
} as const

// WebSocket events
export const WS_EVENTS = {
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
  MESSAGE: 'message',
  GAME_STATE: 'game:state',
  GAME_ACTION: 'game:action',
} as const

// Game constants
export const GAME = {
  MAX_PLAYERS: 6,
  MAX_MESSAGE_LENGTH: 2000,
} as const
