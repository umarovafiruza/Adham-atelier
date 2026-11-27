'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId,
  allowMultiple = false,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenId ? [defaultOpenId] : []
  );

  const toggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5] w-full text-left">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className={`py-4 acc-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between text-left group cursor-pointer"
            >
              <span className="text-sm font-medium tracking-wide text-[#0B0D12] transition-colors group-hover:text-black">
                {item.title}
              </span>
              <span className="acc-icon text-[#6E6E73] group-hover:text-black ml-4 inline-flex">
                <Plus size={16} strokeWidth={1.5} />
              </span>
            </button>
            <div className="acc-body">
              <div>
                <div className="pt-3 text-xs leading-relaxed text-[#6E6E73]">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
