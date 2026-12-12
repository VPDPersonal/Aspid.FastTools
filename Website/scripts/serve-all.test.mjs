import assert from 'node:assert/strict';
import {test} from 'node:test';
import {awaitReady, choosePort, stopOwnedServer} from './serve-all.mjs';

const bin = '/work/current checkout/Website/node_modules/@docusaurus/core/bin/docusaurus.mjs';
const state = {pid: 240, port: 3001};
const ownCommand = `${process.execPath} ${bin} serve --host 127.0.0.1 --port 3001 --no-open`;

test('stops only the recorded process whose command matches the checkout and port', () => {
  const sent = [];
  const directory = '/work/current checkout/Website';
  const signal = (...args) => sent.push(args);
  const owner = {file: bin, directory, signal, getDirectory: () => directory};
  for (const actual of [
    '',
    'node unrelated-service.mjs --port 3001',
    ownCommand.replace('current checkout', 'another checkout'),
    ownCommand.replace('3001', '3002'),
  ]) {
    assert.equal(stopOwnedServer(state, {...owner, getCommand: () => actual}), false);
  }
  assert.equal(stopOwnedServer(state, {...owner, getCommand: () => ownCommand, getDirectory: () => '/work/other/Website'}), false);
  assert.deepEqual(sent, []);
  assert.equal(stopOwnedServer(state, {...owner, getCommand: pid => pid === state.pid ? ownCommand : ''}), true);
  assert.deepEqual(sent, [[state.pid, 'SIGTERM']]);
  assert.equal(stopOwnedServer({pid: -1, port: 3001}, {...owner, getCommand: () => ownCommand}), false);
});

test('skips occupied ports and wraps within the worktree range', () => {
  assert.equal(choosePort(3001, 3001, 3199, port => port === 3001), 3002);
  assert.equal(choosePort(3999, 3200, 3999, port => port === 3999), 3200);
  assert.throws(() => choosePort(3999, 3200, 3999, () => true), /No free documentation port/);
});

test('a response from another listener does not count as success', async () => {
  let fetched = false;
  await assert.rejects(awaitReady({
    ...state,
    url: 'http://127.0.0.1:3001/Aspid.FastTools/',
    getListeners: () => [241],
    request: async () => { fetched = true; return {ok: true}; },
    attempts: 1,
  }), /did not become ready.*\.serve-all\.log/);
  assert.equal(fetched, false);
});

test('reports timeout on HTTP failure and succeeds once the owned listener responds', async () => {
  const options = {...state, url: 'http://127.0.0.1:3001/Aspid.FastTools/', getListeners: () => [state.pid]};
  await assert.rejects(awaitReady({...options, request: async () => ({ok: false}), attempts: 1}), /did not become ready/);
  let calls = 0;
  await awaitReady({...options, request: async () => ({ok: ++calls === 2}), attempts: 2, pause: async () => {}});
  assert.equal(calls, 2);
});
