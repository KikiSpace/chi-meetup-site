'use client';

import React, { useState } from 'react';
import { PdfModal } from '@/components/PdfModal';

interface ProposalLinkProps {
  pdfUrl: string;
  label?: string;
  title?: string;
}

/** Text link that opens a PDF in the site's pop-up viewer. */
export function ProposalLink({
  pdfUrl,
  label = 'Read our workshop proposal',
  title = 'Workshop Proposal',
}: ProposalLinkProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="text-secondary underline underline-offset-2 hover:text-foreground"
      >
        {label} <span aria-hidden="true">→</span>
      </button>
      <PdfModal isOpen={isOpen} onClose={() => setIsOpen(false)} pdfUrl={pdfUrl} title={title} />
    </>
  );
}
