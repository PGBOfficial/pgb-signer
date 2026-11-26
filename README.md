# PGB Signer

**Account Manager & Transaction Signer for Persian Gulf Blockchain**

PGB Signer is an experimental Chrome extension for **Persian Gulf Blockchain Testnet**. It manages local blockchain accounts and handles connection and signing requests from compatible decentralized applications. It is based on [Polkadot.js Extension](https://github.com/polkadot-js/extension), with PGB branding and network defaults.

This is an account manager and signer, **not a full wallet dashboard**. A connected application manages its RPC connection, balances, transaction construction and broadcasting. No permanent PGB RPC connection is added to the extension.

[راهنمای کامل فارسی](README-fa.md) · [Privacy policy](release/docs/PRIVACY.md) · [Upstream attribution](PGB-NOTICE.md) · [Publication guide](release/docs/FINAL-PUBLISH.md)

## Features

- Create Sr25519 accounts and restore accounts through the original recovery and encrypted JSON workflows.
- Encrypt and store account keys locally using the upstream implementation.
- Select which accounts a website can access, review signing requests, and revoke website access.
- Use PGB Testnet defaults while retaining the existing network choices and upstream hardware/external signer workflows.
- Default dark interface, official transparent PGB mark and subtle watermark, and blue actions aligned with the PGB website.
- Versioned Welcome and Security & Privacy notices with complete Persian/English copy and RTL/LTR language selection.
- Awaited, non-destructive encrypted-key hydration before background requests; missing-key diagnostics contain codes/stages, never secrets.

This release adds a background initialization gate: encrypted account records finish loading before requests are served. It also adds safe missing-key diagnostics; cryptographic algorithms, password decryption, signature generation and authorization semantics are retained. Startup hydration does not rewrite account records. Existing internal identifiers and account storage namespaces are preserved. Account identicons and other network names are retained for identification and compatibility.

## Testnet configuration

| Setting | Value |
|---|---|
| Network | Persian Gulf Blockchain Testnet |
| RPC used by DApps | `wss://rpc.persiangulfchain.com` |
| Token | PGC |
| Decimals | 18 |
| SS58 prefix | 42 |
| Genesis hash | `0x723184e0d2628f7bd203c580101778cf0b3428736d617dd59699b29c14d1fb6a` |
| Explorer | https://explorer.persiangulfchain.com |

PGB is the initial network selection when creating an account or importing a recovery phrase. “Any chain” and the other existing networks remain available. Encrypted JSON restoration retains the network information already stored in that file.

## Install in Chrome

1. Obtain `pgb-signer-final-chrome.zip` from an approved release of this repository or the PGB project. Do not treat an unverified third-party build as an official release.
2. Extract the ZIP to a permanent local directory.
3. Open `chrome://extensions`, enable **Developer mode**, and select **Load unpacked**.
4. Choose the extracted directory containing `manifest.json`.
5. Confirm the name **PGB Signer**, the transparent PGB icon, and the dark interface.

For an existing unpacked installation, keep the same installation directory and extension identity when updating. A different directory, browser profile or Chrome Web Store item may have separate storage. Keep a secure encrypted backup before changing the installation channel. Do not delete the previous installation until account access has been verified. No automatic account migration is introduced here.

## Use with the PGB explorer

1. Open the [PGB explorer](https://explorer.persiangulfchain.com) and select the Testnet RPC above.
2. Request extension access from the application.
3. Check the requesting origin and approve only the intended accounts.
4. Before signing, inspect the network, operation, recipient, amount and any warnings.
5. Confirm or reject the request in PGB Signer. The application is responsible for submitting a signed transaction.
6. Revoke site access through **Settings → Manage Website Access**.

Account passwords protect encrypted local keys. The recovery phrase must be protected separately. Password remembering and key locking retain the upstream behavior; closing the popup is not a new global lock operation. The technical injected DApp identifier remains `pgb-wallet`; the visible product name is **PGB Signer**.

## Build from source

Requirements remain those of the pinned upstream source: Node.js >=18.14 and Yarn 4.9.2 through Corepack. This build was produced with Node.js 24. No runtime dependency or lockfile update is introduced.

```sh
corepack yarn install --immutable
corepack yarn test
corepack yarn build:chrome
python3 scripts/pgb_package.py
```

The unpacked Chrome output is `packages/extension/build`. The packaging script creates separate Chrome, clean GitHub source and site/publication-kit ZIPs. It never uploads, pushes, deploys or publishes anything. Python asset/rendering helpers use optional development-only tools; they are not extension runtime dependencies and are not needed to build the existing generated assets.

The manifest retains upstream base version `0.64.1`. The proposed first GitHub pre-release tag is `v0.64.1-pgb-testnet.2`. Future Chrome Web Store binary updates must use a higher manifest version through the normal upstream versioning workflow.

## Verification and limits

See [the final test report](release/docs/FINAL-TEST-REPORT.md) for the exact tests executed and environment limitations. Automated handler tests use simulated Chrome messaging with real cryptography and PGB runtime metadata. A successful local signature test is not a broadcast or an end-to-end installed-Chrome test. Live browser checks that could not be completed are explicitly marked pending. Preview images are not represented as real Chrome screenshots.

Before a public release, complete the [manual Chrome checks](release/docs/MANUAL-TEST.md), confirm the publisher and support contact, and publish a real HTTPS privacy-policy URL. This source preparation does not indicate that a store listing, repository release or website download is already live.

## Privacy and security

There is no added analytics or advertising service. Keys are processed locally in the account/signing workflow. Approved DApps can receive selected public account information and approved signatures. The preserved upstream phishing protection downloads security lists from Polkadot.js infrastructure. Read the [privacy policy](release/docs/PRIVACY.md) for these data flows, optional devices, local storage and deletion limits.

Never commit a recovery phrase, private key, account backup, funding account, real password, credential file or browser profile. Upstream public test vectors, where retained in tests, are not user accounts and must never be funded. Generated test-account recovery phrases are not written to reports.

## License and provenance

PGB Signer is a modified distribution of **Polkadot.js Extension 0.64.1**, pinned to commit `54f44022004f4cefb4a2b929f3a397715a134d6f`, under **Apache License 2.0**. It is not an official release of the Polkadot.js team. Original copyright headers, [LICENSE](LICENSE), [CONTRIBUTORS](CONTRIBUTORS), and [upstream README](UPSTREAM-README.md) are preserved. See [PGB-NOTICE.md](PGB-NOTICE.md) for modifications and branding attribution.

Target repository: https://github.com/PGBOfficial/pgb-signer

Website: https://persiangulfchain.com

Prepared locally only. Publication requires the project owner's final approval.
