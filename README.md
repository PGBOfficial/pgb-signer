# PGB Signer

**Official Account Manager & Transaction Signer for Persian Gulf Blockchain**

PGB Signer is an experimental Chrome extension for **Persian Gulf Blockchain Testnet (PGB)**. It manages local blockchain accounts and handles connection and signing requests from compatible decentralized applications.

It is based on [Polkadot.js Extension](https://github.com/polkadot-js/extension), with PGB branding, network defaults, bilingual support and user interface customizations.

PGB Signer is an account manager and transaction signer, **not a full wallet dashboard**. Connected applications manage RPC connections, balances, transaction construction and broadcasting.

## Official Links

- [PGB Website](https://persiangulfchain.com)
- [PGB Explorer](https://explorer.persiangulfchain.com)
- [PGB GitHub](https://github.com/PGBOfficial)
- [PGB Documentation](https://github.com/PGBOfficial/PGB-Docs)
- [PGB Signer Releases](https://github.com/PGBOfficial/pgb-signer/releases)

[راهنمای کامل فارسی](README-fa.md) · [Privacy Policy](release/docs/PRIVACY.md) · [Upstream Attribution](PGB-NOTICE.md)

## Download PGB Signer

**Current release:** `v0.64.1-pgb-testnet.2`

**Release status:** Experimental Public Testnet Pre-release

### [Download PGB Signer for Chrome](https://github.com/PGBOfficial/pgb-signer/releases/download/v0.64.1-pgb-testnet.2/pgb-signer-release-chrome.zip)

File: `pgb-signer-release-chrome.zip`

SHA-256:

```text
e685a2ead0d620a2486d5b4e621b2356dfffd1dee8f1e617cb69804e21284544
```

Download PGB Signer only from the official PGB GitHub repository. Verify the file checksum before installation.

This version is distributed through GitHub as an unpacked Chrome extension. It is intended for testnet evaluation and is not presented as a Chrome Web Store release.

## Features

- Create Sr25519 blockchain accounts.
- Restore accounts using recovery phrases or encrypted JSON backups.
- Encrypt and store account keys locally using the upstream implementation.
- Manage website connections and account access permissions.
- Review, approve or reject transaction signing requests.
- Revoke website access.
- Use PGB Testnet as the default network selection.
- Retain existing network choices and upstream hardware/external signer workflows.
- Official PGB branding, transparent logo and subtle watermark.
- Dark interface with blue actions aligned with the PGB website.
- English and Persian language support with RTL/LTR layouts.
- Versioned Welcome and Security & Privacy notices.
- Non-destructive encrypted-key hydration before background requests.
- Safe missing-key diagnostics without exposing sensitive information.

This release includes a background initialization gate that allows encrypted account records to finish loading before requests are served.

Cryptographic algorithms, password decryption, signature generation and authorization semantics are retained from the upstream implementation.

Startup hydration does not rewrite account records. Existing internal identifiers, account storage namespaces, identicons and compatible network choices are preserved.

## PGB Testnet Configuration

| Setting | Value |
|---|---|
| Network | Persian Gulf Blockchain Testnet |
| RPC Endpoint | `wss://rpc.persiangulfchain.com` |
| Native Token | PGC |
| Decimals | 18 |
| SS58 Prefix | 42 |
| Genesis Hash | `0x723184e0d2628f7bd203c580101778cf0b3428736d617dd59699b29c14d1fb6a` |
| Explorer | https://explorer.persiangulfchain.com |
| Network Status | Testnet |

PGB is the initial network selection when creating an account or importing a recovery phrase.

"Any chain" and other existing network options remain available. Encrypted JSON restoration retains the network information stored in the backup file.

PGB Signer does not maintain a permanent RPC connection. Network communication and transaction broadcasting are handled by connected applications.

## Install in Chrome

1. Download [pgb-signer-release-chrome.zip](https://github.com/PGBOfficial/pgb-signer/releases/download/v0.64.1-pgb-testnet.2/pgb-signer-release-chrome.zip).
2. Extract the ZIP file to a permanent local directory.
3. Open Google Chrome.
4. Navigate to `chrome://extensions`.
5. Enable **Developer mode**.
6. Select **Load unpacked**.
7. Select the extracted directory containing `manifest.json`.
8. Confirm that the installed extension is named **PGB Signer**.
9. Open the extension and review the Welcome and Security & Privacy notices.

### Updating an Existing Installation

Keep the same installation directory and extension identity when updating an existing unpacked installation.

A different directory, browser profile or Chrome Web Store item may use separate account storage.

Create a secure encrypted backup before changing the installation channel. Do not delete the previous installation until account access has been verified.

No automatic account migration is introduced by this release.

## Create a PGB Testnet Account

1. Open PGB Signer.
2. Select the option to create a new account.
3. Generate a new recovery phrase.
4. Store the recovery phrase securely and offline.
5. Select Persian Gulf Blockchain Testnet as the account network.
6. Enter an account name and a strong password.
7. Complete account creation.
8. Copy your public account address.

Use a newly created testnet account. Never import a recovery phrase associated with real funds or valuable mainnet assets into an experimental testnet installation.

Never share your recovery phrase, private key or account password.

## Connect to PGB Explorer

1. Open the official [PGB Explorer](https://explorer.persiangulfchain.com).
2. Confirm that the selected network is Persian Gulf Blockchain Testnet.
3. If required, select the official RPC endpoint:

   `wss://rpc.persiangulfchain.com`

4. Request extension access from the application.
5. Review the requesting website origin.
6. Approve access only to the intended accounts.
7. Open the Accounts section and verify that your account is available.

The explorer is responsible for communicating with the blockchain network. PGB Signer manages local accounts and signing requests.

## Sign a Testnet Transaction

1. Open a supported transaction interface in PGB Explorer.
2. Select your PGB Signer account.
3. Enter the required transaction information.
4. Review the network, operation, recipient, amount, available fee information and any warnings.
5. Approve or reject the signing request in PGB Signer.
6. If approved, the connected application is responsible for broadcasting the signed transaction.
7. Use the explorer to verify transaction inclusion, finalization and associated events.

Website permissions can be revoked through **Settings → Manage Website Access**.

Account passwords protect encrypted local keys. Recovery phrases must be protected separately.

Password remembering and key locking retain the upstream behavior. Closing the popup does not introduce a new global lock operation.

The technical injected DApp identifier remains `pgb-wallet` for compatibility. The visible product name is **PGB Signer**.

## Build from Source

### Requirements

- Node.js >=18.14
- Yarn 4.9.2 through Corepack
- Python 3 for packaging

The published build was produced using Node.js 24.

```sh
corepack enable
corepack yarn install --immutable
corepack yarn test
corepack yarn build:chrome
python3 scripts/pgb_package.py
```

The unpacked Chrome build is located at:

```text
packages/extension/build
```

The packaging script creates separate Chrome, clean source and site/publication-kit ZIP archives.

It does not automatically upload, push, deploy or publish files.

Python asset and rendering helpers use optional development-only tools. They are not extension runtime dependencies and are not required to build the existing generated assets.

## Version Information

| Component | Version |
|---|---|
| Product | PGB Signer |
| Manifest Version | 0.64.1 |
| GitHub Release | v0.64.1-pgb-testnet.2 |
| Upstream Base | Polkadot.js Extension 0.64.1 |
| Distribution | GitHub Pre-release |
| Intended Environment | PGB Testnet |

Future Chrome Web Store binary updates must use a higher manifest version through the normal upstream versioning workflow.

## Verification and Limitations

Automated handler tests use simulated Chrome messaging with real cryptography and PGB runtime metadata.

A successful local signature test does not constitute a broadcast transaction or a complete end-to-end installed-Chrome test.

Manual browser verification, live transaction testing and independent security review remain important requirements before production or mainnet use.

See the [Manual Test Checklist](release/docs/MANUAL-TEST.md).

Preview images are not represented as real Chrome screenshots.

This GitHub release is intended for experimental testnet evaluation. It does not constitute a production security certification.

## Privacy and Security

PGB Signer does not introduce an analytics or advertising service.

Account keys are processed locally within the account management and signing workflow.

Approved decentralized applications may receive selected public account information and approved signatures.

The preserved upstream phishing protection downloads security lists from Polkadot.js infrastructure.

Read the [Privacy Policy](release/docs/PRIVACY.md) for information about data flows, optional devices, local storage and deletion limitations.

### Important Security Notice

- Use disposable testnet accounts only.
- Do not use real funds or valuable mainnet assets.
- Never disclose recovery phrases or private keys.
- Never share account passwords.
- Verify website origins before approving access.
- Review all transaction details before signing.
- Download builds only from official PGB sources.
- Keep encrypted account backups in a secure location.

Never commit recovery phrases, private keys, account backups, funding account credentials, real passwords, credential files or browser profiles.

Upstream public test vectors are not user accounts and must never be funded.

Generated test-account recovery phrases must not be included in public reports.

## Support and Feedback

Developers, validators and testnet participants are welcome to provide feedback.

Report installation issues, compatibility problems and general bugs through the official repository:

https://github.com/PGBOfficial/pgb-signer/issues

Do not include recovery phrases, private keys, passwords or other sensitive information in public issue reports.

Potential security vulnerabilities should not be disclosed publicly before responsible coordination with the project team.

## License and Provenance

PGB Signer is a modified distribution of **Polkadot.js Extension 0.64.1**, pinned to upstream commit:

`54f44022004f4cefb4a2b929f3a397715a134d6f`

The software is distributed under the **Apache License 2.0**.

PGB Signer is not an official release of the Polkadot.js team.

Original copyright headers, [LICENSE](LICENSE), [CONTRIBUTORS](CONTRIBUTORS) and [Upstream README](UPSTREAM-README.md) are preserved.

See [PGB-NOTICE.md](PGB-NOTICE.md) for modifications and branding attribution.

## About Persian Gulf Blockchain

Persian Gulf Blockchain (PGB) is an independent Layer-1 blockchain project built using the Polkadot SDK.

PGB Signer provides account management and transaction signing capabilities for applications interacting with the PGB network.

The current release is part of the Persian Gulf Blockchain Testnet development and evaluation process.

---

**Persian Gulf Blockchain | PGB**

Website: https://persiangulfchain.com

Explorer: https://explorer.persiangulfchain.com

GitHub: https://github.com/PGBOfficial

**Testnet Release — Not for Production or Mainnet Assets.**
