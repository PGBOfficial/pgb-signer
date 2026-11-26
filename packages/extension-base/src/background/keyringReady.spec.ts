// Copyright 2019-2026 @polkadot/extension-base authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer regression: delayed Chrome storage and non-destructive worker restart.

import type * as _ from '@polkadot/dev-test/globals.d.ts';

import chrome from '@polkadot/extension-mocks/chrome';
import { Keyring } from '@polkadot/keyring';
import { Keyring as UiKeyring } from '@polkadot/ui-keyring/Keyring';
import { u8aToHex } from '@polkadot/util';
import { base58Decode, base58Encode, blake2AsHex, cryptoWaitReady, encodeAddress, mnemonicGenerate, signatureVerify } from '@polkadot/util-crypto';

import { EXTENSION_PREFIX } from '../defaults.js';
import { AccountsStore } from '../stores/index.js';
import { createKeyringInitializer } from './keyringReady.js';

// The upstream options publisher has a process-global once flag. A real worker
// restart gets a new process/module. This unit test isolates only that UI publisher;
// encrypted storage, key loading, locking and cryptographic operations stay real.
function isolatedKeyring (): UiKeyring {
  const instance = new UiKeyring();

  instance.keyringOption.init = () => undefined;
  return instance;
}

const tick = () => new Promise<void>(resolve => setTimeout(resolve, 0));

describe('PGB keyring startup hydration', () => {
  it('reproduces the old missing-pair race, then waits for storage before serving queued work without rewriting a record', async () => {
    await cryptoWaitReady();
    const password = 'ephemeral-regression-password';
    const temporary = new Keyring({ type: 'sr25519' }).addFromUri(mnemonicGenerate(12));
    const address = temporary.address;
    const json = temporary.toJson(password);
    const name = `${EXTENSION_PREFIX}accounts:account:${u8aToHex(temporary.publicKey)}`;
    const snapshot = { [name]: json };
    const before = blake2AsHex(JSON.stringify(snapshot));
    let completeRead!: (value: typeof snapshot) => void;
    let writes = 0;
    let removals = 0;

    chrome.storage.local.set.callsFake(async () => { writes++; });
    chrome.storage.local.remove.callsFake(async () => { removals++; });
    chrome.storage.local.get.callsFake(() => new Promise(resolve => { completeRead = resolve; }));

    // Original startup returns before asynchronous Chrome storage has supplied keys.
    const original = isolatedKeyring();

    original.loadAll({ store: new AccountsStore(), type: 'sr25519' });
    expect(() => original.getPair(address)).toThrow(/Unable to retrieve keypair/);
    completeRead(snapshot);
    await tick();
    expect(original.getPair(address).isLocked).toBe(true);

    // Model the empty in-memory keyring of a newly started service worker.
    const restarted = isolatedKeyring();
    writes = 0;
    removals = 0;
    const initialize = createKeyringInitializer(restarted);
    const first = initialize();
    expect(initialize()).toBe(first);
    let served = false;
    const queued = first.then(() => {
      const pair = restarted.getPair(address);

      served = true;
      expect(pair.isLocked).toBe(true);
      expect(() => pair.decodePkcs8('incorrect-regression-password')).toThrow();
      pair.decodePkcs8(password);
      const bytes = new Uint8Array([80, 71, 66]);

      expect(signatureVerify(bytes, pair.sign(bytes), address).isValid).toBe(true);
      pair.lock();
      // Different SS58 display prefixes must resolve to the identical public key.
      expect(restarted.getPair(encodeAddress(pair.publicKey, 0))).toBe(pair);
    });

    await tick();
    expect(served).toBe(false);
    expect(() => restarted.getPair(address)).toThrow(/initialised|Unable to retrieve keypair/);
    completeRead(snapshot);
    await queued;
    expect(served).toBe(true);
    expect(writes).toBe(0);
    expect(removals).toBe(0);
    expect(blake2AsHex(JSON.stringify(snapshot))).toBe(before);
  });

  it('fails closed on unavailable storage without deleting or creating an account', async () => {
    let writes = 0;

    chrome.storage.local.get.callsFake(async () => { throw new Error('test-only storage failure'); });
    chrome.storage.local.set.callsFake(async () => { writes++; });
    chrome.storage.local.remove.callsFake(async () => { writes++; });
    const initialize = createKeyringInitializer(isolatedKeyring());

    await expect(initialize()).rejects.toThrow(/PGB_STORAGE_READ_FAILED/);
    expect(writes).toBe(0);
  });

  it('leaves mismatched or corrupt encrypted records untouched and reports no secret material', async () => {
    await cryptoWaitReady();
    const temporary = new Keyring({ type: 'sr25519' }).addFromUri(mnemonicGenerate(12));
    const json = temporary.toJson('ephemeral-test-only');
    const name = `${EXTENSION_PREFIX}accounts:account:0x${'11'.repeat(32)}`;
    const snapshot = { [name]: json };
    const before = blake2AsHex(JSON.stringify(snapshot));
    let writes = 0;

    chrome.storage.local.get.callsFake(async () => snapshot);
    chrome.storage.local.set.callsFake(async () => { writes++; });
    chrome.storage.local.remove.callsFake(async () => { writes++; });
    const isolated = isolatedKeyring();

    await createKeyringInitializer(isolated)();
    expect(() => isolated.getPair(temporary.address)).toThrow(/Unable to retrieve keypair/);
    expect(writes).toBe(0);
    expect(blake2AsHex(JSON.stringify(snapshot))).toBe(before);
  });
  it('preserves the upstream legacy stored-address checksum compatibility without rewriting JSON', async () => {
    await cryptoWaitReady();
    const original = new Keyring({ type: 'sr25519' }).addFromUri(mnemonicGenerate(12));
    const json = original.toJson('ephemeral-legacy-test');
    const legacyBytes = base58Decode(json.address);

    legacyBytes[legacyBytes.length - 1] ^= 1;
    const legacy = { ...json, address: base58Encode(legacyBytes) };
    const snapshot = { [`${EXTENSION_PREFIX}accounts:account:${u8aToHex(original.publicKey)}`]: legacy };
    const before = blake2AsHex(JSON.stringify(snapshot));
    let writes = 0;

    chrome.storage.local.get.callsFake(async () => snapshot);
    chrome.storage.local.set.callsFake(async () => { writes++; });
    chrome.storage.local.remove.callsFake(async () => { writes++; });
    const restored = isolatedKeyring();

    await createKeyringInitializer(restored)();
    expect(restored.getPair(original.address).isLocked).toBe(true);
    expect(writes).toBe(0);
    expect(blake2AsHex(JSON.stringify(snapshot))).toBe(before);
  });

});
