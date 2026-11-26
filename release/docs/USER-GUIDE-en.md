# Using PGB Signer

PGB Signer manages accounts and signs requests for Persian Gulf Blockchain Testnet. The connected website handles balances, RPC connections and transaction submission.

## Install

Download the approved Chrome ZIP, extract it to a permanent directory, open chrome://extensions, enable Developer mode and use Load unpacked to select the directory containing manifest.json.

When updating an existing unpacked installation, keep the same directory and extension identity. Back up accounts securely before changing profile, folder or installation channel. Do not remove the previous installation before verifying account access.

## Create or restore an account

Use the add-account menu to create an account, import a recovery phrase, or restore an encrypted JSON backup. Store the recovery phrase offline and do not include it in screenshots. Your account password encrypts the local key; protect the phrase separately. PGB is the initial network selection; other networks and Any chain remain available.

## Connect a website

Open [the PGB explorer](https://explorer.persiangulfchain.com). Select Persian Gulf Blockchain Testnet with wss://rpc.persiangulfchain.com. Confirm the requesting origin and approve only the accounts you intend to share. Reject unfamiliar requests. Use Settings → Manage Website Access to review or revoke permissions.

## Sign a transaction

Check the network, operation, destination, amount and warnings in the signing request. Enter the account password if needed and approve or cancel. Signing does not by itself mean a transaction has been broadcast. The website sends it to the network.

With remember-password disabled, the original handler relocks the key after signing. Remember-password temporarily keeps it available in memory. Closing the popup is not a global lock operation.

## Testnet details

Token: PGC. Decimals: 18. SS58: 42. Use disposable Testnet accounts for testing.

## When something fails

Record Chrome version, extension version, requesting site and reproduction steps. Inspect the extension Errors/Service worker console in chrome://extensions and the website console. Redact addresses if sensitive and never send a password, phrase, private key or account backup to support.

Read the Privacy and About pages for data sharing and Apache-2.0 attribution. The upstream phishing protection and DApp approval flow remain in place.

## Onboarding and missing-key diagnostics

Welcome and Security & Privacy appear once for the new content version. Select Persian/English on either page; direction follows the selected language. Finishing both notices suppresses repeat display.

For PGB_KEYPAIR_UNAVAILABLE, keep the existing account and installation. After securing a backup, reload the same installation and request signing again from the site. If it persists, use Inspect service worker to share only PGB_KEYRING_READY, PGB_STORAGE_READ_FAILED, PGB_KEY_RECORD_INVALID or PGB_KEYPAIR_UNAVAILABLE codes and stages. Never send phrases, passwords, keys, account JSON or a Storage dump. Storage failures do not reset accounts; records remain untouched.
