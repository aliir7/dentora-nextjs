'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { useState, type ReactNode } from 'react';
import { PiSlidersHorizontal, PiX } from 'react-icons/pi';
export function ShopFilterPanel({ children, resultCount, activeCount }: { children: ReactNode; resultCount: string; activeCount: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="shop-sidebar">{children}</aside>
      <div className="mobile-filter-trigger">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="store-button"><PiSlidersHorizontal size={20} /> فیلتر و مرتب‌سازی {activeCount > 0 && <span className="filter-count">{activeCount.toLocaleString('fa-IR')}</span>}</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="story-overlay" />
            <Dialog.Content className="filter-sheet">
              <div className="search-modal-heading">
                <Dialog.Title>فیلتر محصولات</Dialog.Title>
                <Dialog.Close className="icon-action" aria-label="بستن فیلتر"><PiX size={22} /></Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">نتایج به‌صورت زنده با انتخاب فیلتر تغییر می‌کنند.</Dialog.Description>
              {children}
              <div className="mobile-filter-footer">
                <span role="status">{resultCount}</span>
                <Dialog.Close className="store-button">مشاهده نتایج</Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </>
  );
}
