// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer: replaces the unrelated migration notice with security onboarding.

import React from 'react';

import PgbOnboarding from './PgbOnboarding.js';

export default function SecurityPrivacy (): React.ReactElement {
  return <PgbOnboarding stage='security' />;
}
