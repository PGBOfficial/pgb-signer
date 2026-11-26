// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// Modified for PGB Signer: presentation and brand identity only.

export declare type Theme = 'light' | 'dark';

export const themes = ['light', 'dark'] as const;

export function chooseTheme (): Theme {
  const preferredTheme = localStorage.getItem('theme');

  if (preferredTheme) {
    return preferredTheme === 'dark'
      ? 'dark'
      : 'light';
  }

  // PGB Signer starts in the metallic dark theme; existing preferences remain honored.
  return 'dark';
}
