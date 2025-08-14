'use client'
import * as React from 'react'
import { LiveProvider, LiveEditor, LivePreview, LiveError } from 'react-live'
import { Chip, Link, Typo, Autocomplete, Icon } from '@neopto/ui';

const scope = { React, Chip, Link, Typo, Autocomplete, Icon };

export default function Live({ code, edit = false }: { code: string, edit?: boolean }) {
  return (
    <LiveProvider code={code.trim()} scope={scope} language="tsx">
      <div
        className="neo-root border border-neutral-100 p-6 mb-2 shadow-sm"
        style={{ borderRadius: '0.5rem' }}
      >
        <LivePreview />
      </div>
      {edit && (
        <div className="mt-2 rounded-xl border border-neutral-100 bg-neutral-50">
          <LiveEditor style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13, padding: 14, background: 'transparent', color: 'rgb(var(--neutral-900))' }} />
        </div>
      )}
      <LiveError />
    </LiveProvider>
  )
}
