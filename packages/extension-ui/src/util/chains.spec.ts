// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer: verify retained network choices.

import type * as _ from '@polkadot/dev-test/globals.d.ts';

import { pgb } from '@polkadot/extension-chains';
import { selectableNetworks } from '@polkadot/networks';

import chains from './chains.js';

describe('PGB network choices', () => {
  it('adds PGB without removing any upstream chain', () => {
    const original = selectableNetworks.filter(network => network.genesisHash.length);
    expect(chains.length).toBe(original.length + 1);
    for (const network of original) {
      expect(chains.some(chain => chain.genesisHash === network.genesisHash[0])).toBe(true);
    }
    expect(chains.some(chain => chain.genesisHash === pgb.genesisHash && chain.ss58Format === 42)).toBe(true);
  });
});
