// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// Modified for PGB Signer: branding / PGB network defaults only.

import type { MetadataDefBase } from '@polkadot/extension-inject/types';

import { pgb } from '@polkadot/extension-chains';
import { selectableNetworks } from '@polkadot/networks';

const hashes: MetadataDefBase[] = [pgb, ...selectableNetworks
  .filter(({ genesisHash }) => !!genesisHash.length)
  .map((network) => ({
    chain: network.displayName,
    genesisHash: network.genesisHash[0],
    icon: network.icon,
    ss58Format: network.prefix
  }))];

export default hashes;
