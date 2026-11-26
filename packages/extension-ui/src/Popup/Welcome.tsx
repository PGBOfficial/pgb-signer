// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// PGB Signer: versioned bilingual introduction.

import React from 'react';

import PgbOnboarding from './PgbOnboarding.js';

export default function Welcome (): React.ReactElement {
  return <PgbOnboarding stage='welcome' />;
}
