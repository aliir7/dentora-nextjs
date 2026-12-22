'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { useState, type ReactNode } from 'react';
import { PiSlidersHorizontal, PiX } from 'react-icons/pi';
export function ShopFilterPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="shop-sidebar">{children}</aside>
      <div className="mobile-filter-trigger">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="store-button">
            <PiSlidersHorizontal size={20} /> فیلتر و مرتب‌سازی
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="story-overlay" />
            <Dialog.Content className="filter-sheet">
              <div className="search-modal-heading">
                <Dialog.Title>فیلتر محصولات</Dialog.Title>
                <Dialog.Close className="icon-action" aria-label="بستن فیلتر">
                  <PiX size={22} />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                دسته، برند و قیمت را انتخاب کنید.
              </Dialog.Description>
              <div>{children}</div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </>
  );
}
