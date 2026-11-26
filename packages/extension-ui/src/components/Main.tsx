// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0

import React from 'react';

import logo from '../assets/pjs.svg';
import { styled } from '../styled.js';

interface Props {
  children: React.ReactNode;
  className?: string;
}

function Main ({ children, className }: Props): React.ReactElement<Props> {
  return (
    <main className={className}>
      {children}
    </main>
  );
}

export default styled(Main)<Props>`
  position: relative;
  isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: url(${logo}) center center / 75% auto no-repeat;
    opacity: 0.05;
    filter: drop-shadow(0 0 22px rgba(38, 141, 216, 0.24));
  }

  display: flex;
  flex-direction: column;
  height: calc(100vh - 2px);
  background: var(--background);
  color: var(--textColor);
  font-size: var(--fontSize);
  line-height: var(--lineHeight);
  border: 1px solid var(--inputBorderColor);

  * {
    font-family: var(--fontFamily);
  }

  > * {
    padding-left: 24px;
    padding-right: 24px;
  }
`;
