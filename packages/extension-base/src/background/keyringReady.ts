// Copyright 2019-2026 @polkadot/extension-base authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer: await encrypted-storage hydration before serving background requests.

import type { KeyringPair, KeyringPair$Json } from '@polkadot/keyring/types';
import type { KeyringJson, KeyringStore } from '@polkadot/ui-keyring/types';

import { keyring } from '@polkadot/ui-keyring';
import { u8aToHex } from '@polkadot/util';
import { cryptoWaitReady, decodeAddress } from '@polkadot/util-crypto';

import { EXTENSION_PREFIX } from '../defaults.js';
import { AccountsStore } from '../stores/index.js';

let initialization: Promise<void> | undefined;

/** Internal factory permits a fresh-worker regression test without exposing a reset API. */
export function createKeyringInitializer (target = keyring): () => Promise<void> {
  let ready: Promise<void> | undefined;

  return () => ready ||= (async (): Promise<void> => {
    if (!await cryptoWaitReady()) {
      throw new Error('PGB_CRYPTO_INIT_FAILED');
    }

    // Read first. loadAll returns void and does NOT await an asynchronous store.all().
    let snapshot: Record<string, unknown>;

    try {
      snapshot = await chrome.storage.local.get(null);
    } catch {
      console.error('[PGB] PGB_STORAGE_READ_FAILED');
      throw new Error('PGB_STORAGE_READ_FAILED: account storage could not be read. No account was modified.');
    }

    const prefix = EXTENSION_PREFIX && EXTENSION_PREFIX !== 'polkadot{.js}'
      ? `${EXTENSION_PREFIX}accounts:`
      : '';
    const store = new AccountsStore();
    let hydrating = true;
    let invalid = 0;
    const adapter: KeyringStore = {
      all: (cb) => {
        for (const [name, value] of Object.entries(snapshot)) {
          if (name.startsWith(prefix)) {
            const key = name.slice(prefix.length);

            if (/^account:0x[0-9a-f]+$/i.test(key)) {
              try {
                const json = value as KeyringJson;

                if (`account:${u8aToHex(decodeAddress(json.address, true))}`.toLowerCase() !== key.toLowerCase()) {
                  throw new Error('record identity mismatch');
                }
              } catch {
                invalid++;
                continue;
              }
            }

            cb(key, value as KeyringJson);
          }
        }
      },
      get: (name, cb) => { void store.get(name, cb); },
      // Upstream loadAll refreshes observable records through store.set(). Suppress
      // these startup writes/legacy rewrites; normal user-initiated storage is unchanged.
      set: (name, value, cb) => { if (hydrating) { cb?.(); } else { void store.set(name, value, cb); } },
      remove: (name, cb) => { if (hydrating) { cb?.(); } else { void store.remove(name, cb); } }
    };

    target.loadAll({
      store: adapter,
      type: 'sr25519',
      filter: (json) => {
        try {
          if (!json || typeof json.address !== 'string' || !json.meta || typeof json.meta !== 'object') {
            throw new Error('invalid record');
          }

          // Validate encrypted records without decrypting or logging their contents.
          if ('encoded' in json && json.encoded) {
            target.keyring.createFromJson(json as KeyringPair$Json, true);
          }

          return true;
        } catch {
          invalid++;
          return false;
        }
      }
    });
    hydrating = false;
    console.info('[PGB] PGB_KEYRING_READY', { loadedPairs: target.getPairs().length, invalidRecords: invalid });

    if (invalid) {
      console.warn('[PGB] PGB_KEY_RECORD_INVALID: unreadable records were left untouched.');
    }
  })();
}

const initialize = createKeyringInitializer();

export function ensureKeyringReady (): Promise<void> {
  return initialization ||= initialize();
}

/** No address, encrypted JSON, password, phrase or signing payload is logged. */
export function requireSigningPair (address: string, stage: 'request' | 'unlock' | 'approve'): KeyringPair {
  try {
    return keyring.getPair(address);
  } catch {
    console.warn('[PGB] PGB_KEYPAIR_UNAVAILABLE', { stage });
    throw new Error('PGB_KEYPAIR_UNAVAILABLE: this account key is unavailable in this extension. Keep the existing installation and backups; check the selected account and extension. کلید این حساب در این افزونه در دسترس نیست؛ حساب یا نصب قبلی را حذف نکنید.');
  }
}
