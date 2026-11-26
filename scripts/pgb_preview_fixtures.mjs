// Test-only public UI fixtures. Never included in the installable extension.
import { writeFileSync, mkdirSync } from 'node:fs';
import { pgb, metadataExpand } from '@polkadot/extension-chains';
import { Metadata } from '@polkadot/types';
import { encodeAddress } from '@polkadot/util-crypto';
import { decorateExtrinsics } from '@polkadot/types/metadata/decorate/extrinsics';

const address = encodeAddress(new Uint8Array(32).fill(7), 42); // public preview data; no private key
const { registry } = metadataExpand(pgb);
const metadata = new Metadata(registry, pgb.rawMetadata);
const call = decorateExtrinsics(registry, metadata.asLatest, metadata.version).balances.transferKeepAlive(address, '500000000000000000');
const payload = registry.createType('SignerPayload', {address, blockHash:pgb.genesisHash, blockNumber:0, era:'0x00', genesisHash:pgb.genesisHash, method:call.toHex(), nonce:0, signedExtensions:registry.signedExtensions, runtimeVersion:{specVersion:pgb.specVersion, transactionVersion:2}, tip:0, version:4}).toPayload();
mkdirSync('signer-reports/preview', {recursive:true});
writeFileSync('signer-reports/preview/fixtures.json', JSON.stringify({pgb,address,payload}));
