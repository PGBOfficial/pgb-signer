// Copyright 2019-2026 @polkadot/extension-base authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB-only integration test. Upstream handlers and security logic are unchanged.

import chrome from '@polkadot/extension-mocks/chrome';

import type * as _ from '@polkadot/dev-test/globals.d.ts';
import type { ResponseSigning } from '../types.js';

import { mkdirSync, writeFileSync } from 'node:fs';

import { metadataExpand, pgb } from '@polkadot/extension-chains';
import { Metadata } from '@polkadot/types';
import { decorateExtrinsics } from '@polkadot/types/metadata/decorate/extrinsics';
import keyring from '@polkadot/ui-keyring';
import { cryptoWaitReady, signatureVerify } from '@polkadot/util-crypto';

import { AccountsStore } from '../../stores/index.js';
import Extension from './Extension.js';
import State from './State.js';
import Tabs from './Tabs.js';

describe('PGB branded upstream extension', () => {
  it('creates, encrypts, restores and relocks an account; authorizes the PGB origin and signs a real-runtime payload without broadcast', async () => {
    chrome.storage.local.remove.returns(Promise.resolve());
    await cryptoWaitReady();
    keyring.loadAll({ store: new AccountsStore(), type: 'sr25519' });
    const state = new State({}, 0);
    await state.init();
    const extension = new Extension(state);
    const tabs = new Tabs(state);
    const port = {} as chrome.runtime.Port;
    const password = 'test-only-pgb-password-2026';
    const generated = await extension.handle('seed', 'pri(seed.create)', { length: 24, type: 'sr25519' }, port);
    const { address, seed } = generated;
    expect(seed.split(' ').length).toBe(24);
    await extension.handle('create', 'pri(accounts.create.suri)', { name: 'PGB disposable test', password, suri: seed, type: 'sr25519', genesisHash: pgb.genesisHash }, port);
    const backup = await extension.handle('backup', 'pri(accounts.export)', { address, password }, port);
    expect(backup.exportedJson.encoding.type.includes('scrypt')).toBe(true);
    expect(JSON.stringify(backup.exportedJson).includes(seed)).toBe(false);
    await extension.handle('forget', 'pri(accounts.forget)', { address }, port);
    await extension.handle('restore', 'pri(json.restore)', { file: backup.exportedJson, password }, port);
    let pair = keyring.getPair(address);
    expect(pair.address).toBe(address);
    pair.lock();
    expect(pair.isLocked).toBe(true);
    expect(() => pair.decodePkcs8('incorrect-test-password')).toThrow();
    pair.decodePkcs8(password);
    expect(pair.isLocked).toBe(false);
    pair.lock();

    // Restore from the generated phrase as well as the encrypted JSON above.
    await extension.handle('forget-before-seed', 'pri(accounts.forget)', { address }, port);
    await extension.handle('restore-seed', 'pri(accounts.create.suri)', { name: 'PGB disposable seed restore', password, suri: seed, type: 'sr25519', genesisHash: pgb.genesisHash }, port);
    pair = keyring.getPair(address);
    expect(pair.address).toBe(address);
    pair.lock();

    // Exercise negative approval paths without contacting any site.
    const deniedOrigin = 'https://rejected.pgb.test/';
    const denied = tabs.handle('deny', 'pub(authorize.tab)', { origin: 'PGB rejection fixture' }, deniedOrigin, port);
    const deniedCheck = expect(denied).rejects.toThrow(/rejected/i);
    await extension.handle('deny-site', 'pri(authorize.reject)', state.allAuthRequests[0].id, port);
    await deniedCheck;
    expect(state.allAuthRequests.length).toBe(0);

    const origin = 'https://explorer.persiangulfchain.com/';
    const enabled = tabs.handle('enable', 'pub(authorize.tab)', { origin: 'PGB Explorer compatibility test' }, origin, port);
    expect(state.allAuthRequests.length).toBe(1);
    await extension.handle('approve-site', 'pri(authorize.approve)', { id: state.allAuthRequests[0].id, authorizedAccounts: [address] }, port);
    await enabled;
    const accounts = await tabs.handle('list', 'pub(accounts.list)', { anyType: false }, origin, port);
    expect((accounts as Array<{ address: string }>).some(account => account.address === address)).toBe(true);

    const { registry } = metadataExpand(pgb);
    const metadata = new Metadata(registry, pgb.rawMetadata);
    const calls = decorateExtrinsics(registry, metadata.asLatest, metadata.version);
    const call = calls['balances']['transferKeepAlive'](address, '500000000000000000');
    const payload = registry.createType('SignerPayload', {
      address,
      blockHash: pgb.genesisHash,
      blockNumber: 0,
      era: '0x00',
      genesisHash: pgb.genesisHash,
      method: call.toHex(),
      nonce: 0,
      signedExtensions: registry.signedExtensions,
      runtimeVersion: { specVersion: pgb.specVersion, transactionVersion: 2 },
      tip: 0,
      version: 4
    }).toPayload();
    expect(parseInt(payload.specVersion, 16)).toBe(pgb.specVersion);
    expect(parseInt(payload.transactionVersion, 16)).toBe(2);
    const cancelled = tabs.handle('cancel-sign', 'pub(extrinsic.sign)', payload, origin, port);
    const cancelCheck = expect(cancelled).rejects.toThrow(/Cancelled/);
    await extension.handle('cancel-sign', 'pri(signing.cancel)', { id: state.allSignRequests[0].id }, port);
    await cancelCheck;
    expect(pair.isLocked).toBe(true);
    expect(state.allSignRequests.length).toBe(0);
    const pending = tabs.handle('sign', 'pub(extrinsic.sign)', payload, origin, port);
    expect(state.allSignRequests.length).toBe(1);
    await expect(extension.handle('wrong-sign-password', 'pri(signing.approve.password)', { id: state.allSignRequests[0].id, password: 'incorrect-test-password', savePass: false }, port)).rejects.toThrow();
    expect(pair.isLocked).toBe(true);
    expect(state.allSignRequests.length).toBe(1);
    await extension.handle('approve-sign', 'pri(signing.approve.password)', { id: state.allSignRequests[0].id, password, savePass: false }, port);
    const response = await pending as ResponseSigning;
    const bytes = registry.createType('ExtrinsicPayload', payload, { version: payload.version }).toU8a({ method: true });
    const signedBytes = bytes.length > 256 ? registry.hash(bytes) : bytes;
    expect(signatureVerify(signedBytes, response.signature, address).isValid).toBe(true);
    expect(pair.isLocked).toBe(true);
    const deniedMeta = state.injectMetadata(origin, pgb);
    const deniedMetaCheck = expect(deniedMeta).rejects.toThrow(/rejected/i);
    await extension.handle('reject-meta', 'pri(metadata.reject)', { id: state.allMetaRequests[0].id }, port);
    await deniedMetaCheck;
    expect(state.allMetaRequests.length).toBe(0);
    const approvedMeta = state.injectMetadata(origin, pgb);
    await extension.handle('approve-meta', 'pri(metadata.approve)', { id: state.allMetaRequests[0].id }, port);
    expect(await approvedMeta).toBe(true);

    mkdirSync('final-reports', { recursive: true });
    writeFileSync('final-reports/pgb-signing-test.json', JSON.stringify({
      status: 'pass', classification: 'Upstream real key/crypto/approval handlers with mocked Chrome; actual PGB RPC metadata, NOT Chrome UI or on-chain transfer',
      account: address, genesis: pgb.genesisHash, specVersion: pgb.specVersion, origin,
      tests: ['create', 'encrypted backup', 'restore', 'lock', 'wrong password rejected', 'unlock', 'site approval', 'authorized account list', 'PGB transfer payload approval', 'valid signature', 'relock after signing', 'seed recovery round trip', 'DApp rejection', 'wrong signing password rejected', 'signature cancellation', 'metadata rejection', 'metadata approval'],
      broadcast: false, mnemonicLogged: false
    }, null, 2));
  });
});
