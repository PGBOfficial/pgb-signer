// Copyright 2019-2026 @polkadot/extension-ui authors & contributors
// SPDX-License-Identifier: Apache-2.0
// Modified for PGB Signer: supplied brand artwork; original create-account action retained.

import React from 'react';

import logo from '../../assets/pjs.svg';
import { styled } from '../../styled.js';

interface Props {
  className?: string;
  onClick: () => void;
}

function AddAccountImage ({ className, onClick }: Props): React.ReactElement<Props> {
  return (
    <button
      aria-label='Create account'
      className={className}
      onClick={onClick}
      type='button'
    >
      <img
        alt='PGB Signer'
        src={logo}
      />
    </button>
  );
}

export default React.memo(styled(AddAccountImage)<Props>`
  background: transparent;
  border: none;
  cursor: pointer;
  height: 265px;
  padding: 24px;
  width: 265px;

  img {
    height: 100%;
    object-fit: contain;
    width: 100%;
  }
`);
