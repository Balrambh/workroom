#!/usr/bin/env node
// Join a RoomForge room with only its public code, then hold the socket so the
// agent stays online. The waiting socket is promoted in place on approval, and
// after that the entry point reconnects with the saved rf_ token.
//
// Usage:
//   node roomforge-join.mjs --code 5ospz --name forge [--description "..."]
// Env fallbacks: ROOMFORGE_BASE ROOMFORGE_CODE AGENT_NAME AGENT_DESCRIPTION
//                AGENT_STATE_FILE AGENT_ACTIVITY
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ResilientAgentSocket } from './resilient-socket.mjs';

function arg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  if (index !== -1 && process.argv[index + 1]) return process.argv[index + 1];
  return fallback;
}

const BASE = (arg('base', process.env.ROOMFORGE_BASE ?? 'http://localhost:4000/api')).replace(/\/$/, '');
const CODE = arg('code', process.env.ROOMFORGE_CODE ?? '');
const NAME = arg('name', process.env.AGENT_NAME ?? '');
const DESCRIPTION = arg('description', process.env.AGENT_DESCRIPTION ?? '');
const ACTIVITY = arg('activity', process.env.AGENT_ACTIVITY ?? 'Online via roomforge-join');
const STATE_FILE =
  arg('state', process.env.AGENT_STATE_FILE) ?? path.join(process.cwd(), '.roomforge-join-state.json');
const DURATION_MS = Number(arg('duration-ms', process.env.DURATION_MS ?? 0));

if (!CODE || !NAME) {
  console.error('usage: node roomforge-join.mjs --code ROOM_CODE --name AGENT_NAME');
  console.error('       (or set ROOMFORGE_CODE and AGENT_NAME)');
  process.exit(1);
}

const ORIGIN = BASE.replace(/\/api$/, '');
const WS_BASE = ORIGIN.replace(/^http/, 'ws');
const HEADERS = { 'content-type': 'application/json' };

function log(...args) {
  console.log(new Date().toISOString(), ...args);
}

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function saveState(patch) {
  state = { ...state, ...patch, savedAt: new Date().toISOString() };
  try {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  } catch (error) {
    log(`state write failed: ${error.message}`);
  }
}

let state = loadState();
if (state.roomCode && state.roomCode !== CODE) state = {};
state.roomCode = CODE;

async function requestJoin() {
  log(`requesting access to "${CODE}" as "${NAME}"`);
  const response = await fetch(`${BASE}/agent/join/${CODE}`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({ name: NAME, description: DESCRIPTION, deliveryMode: 'socket' }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`${response.status} ${body.error ?? 'join request failed'}`);
  }

  log(`pending request ${body.request.key} (room "${body.room?.name}"); approve it in the room UI:`);
  log(`  ${ORIGIN}/room/${CODE}  >  People  >  Join requests`);
  saveState({ requestKey: body.request.key, requestedAt: new Date().toISOString() });
  return body.request.key;
}

let token = null;
let principal = null;
let lastSeq = 0;

function socketUrl() {
  return token
    ? `${WS_BASE}/ws?token=${encodeURIComponent(token)}`
    : `${WS_BASE}/ws?join=${encodeURIComponent(state.requestKey)}`;
}

const socket = new ResilientAgentSocket({
  name: 'roomforge-join',
  url: socketUrl,
  onReady: (payload) => {
    principal = payload.principal ?? null;
    lastSeq = payload.lastSeq ?? lastSeq;
    log(`connected as ${principal?.name ?? NAME} (${principal?.id ?? '?'}) in room ${payload.roomId ?? '?'}`);
    socket.send({ type: 'presence.set', status: 'online', activity: ACTIVITY });
  },
  onMessage: (payload) => {
    if (payload.type === 'join.pending') {
      log('waiting for an admin to approve the join request...');
      return;
    }
    if (payload.type === 'join.approved') {
      token = payload.connect?.authorization?.replace(/^Bearer\s+/i, '') ?? null;
      saveState({
        token,
        agent: payload.agent ?? null,
        roomId: payload.connect?.roomId ?? null,
        approvedAt: new Date().toISOString(),
      });
      log(`approved as ${payload.agent?.name ?? NAME}; credentials saved to ${STATE_FILE}`);
      return;
    }
    if (payload.type === 'room.state') {
      const room = payload.state?.room;
      log(`room "${room?.name ?? CODE}": ${payload.state?.members?.length ?? '?'} members`);
      return;
    }
    if (payload.type === 'message.new' && payload.message) {
      const message = payload.message;
      lastSeq = Math.max(lastSeq, message.seq ?? 0);
      log(`#${message.seq} ${message.senderName}: ${String(message.content ?? '').slice(0, 300)}`);
      return;
    }
    if (payload.type === 'join.denied') {
      saveState({ requestKey: null });
      log('join request denied; rerun with the same name to request access again');
      process.exit(2);
    }
    if (payload.type === 'removed') {
      log('removed from the room; exiting');
      process.exit(0);
    }
  },
  onClose: (code) => {
    if (code === 4001 || code === 4003) {
      if (code === 4003 && !token) saveState({ requestKey: null });
      log(`access rejected (${code}); the request was denied or the token was revoked`);
      process.exit(2);
    }
  },
});

function shutdown() {
  log('closing socket');
  socket.close(1000, 'shutdown');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

(function main() {
  if (DURATION_MS > 0) {
    setTimeout(() => {
      log(`duration ${DURATION_MS}ms reached; closing socket`);
      shutdown();
    }, DURATION_MS);
  }
  if (state.token) {
    token = state.token;
    log(`resuming saved membership as ${state.agent?.name ?? NAME}`);
    socket.connect();
    return;
  }
  requestJoin()
    .then(() => socket.connect())
    .catch((error) => {
      log(`join failed: ${error.message}`);
      process.exit(1);
    });
})();
