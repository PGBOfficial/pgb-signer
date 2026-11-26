// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// Modified for PGB Signer: presentation and brand identity only.

import React from 'react';

import { styled } from '../styled.js';

interface Props {
  className?: string;
  icon: string;
  onClick?: () => void;
}

function Icon ({ className = '', icon, onClick }: Props): React.ReactElement<Props> {
  return (
    <div
      className={`${className} icon`}
      onClick={onClick}
    >
      {icon}
    </div>
  );
}

export default styled(Icon)<Props>(({ onClick }) => `
  background: var(--boxBackground);
  border-radius: 50%;
  box-sizing: border-box;
  cursor: ${onClick ? 'pointer' : 'inherit'};
  text-align: center;
`);
