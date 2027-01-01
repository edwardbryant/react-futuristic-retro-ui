import { useEffect } from 'react';

/* Space to leave between the menu and the edge of the window, and the tallest it can be, in pixels */
const EDGE = 8;
const MAX_HEIGHT = 320;

/* Hangs the menu from the field, or stands it on top if there's more room there */
const placeMenu = (menu, field) => {
  const { top, bottom, left, width } = field.getBoundingClientRect();
  const windowHeight = document.documentElement.clientHeight;
  const below = windowHeight - bottom - EDGE;
  const above = top - EDGE;
  const isAbove = Math.min(menu.scrollHeight, MAX_HEIGHT) > below && above > below;

  menu.dataset.side = isAbove ? 'top' : 'bottom';
  Object.assign(menu.style, {
    left: `${left}px`,
    width: `${width}px`,
    top: isAbove ? 'auto' : `${bottom}px`,
    bottom: isAbove ? `${windowHeight - top}px` : 'auto',
    maxHeight: `${Math.max(Math.min(MAX_HEIGHT, isAbove ? above : below), 0)}px`,
  });
};

/* Shows the menu while it's open, and keeps it attached to the field. setIsOpen must stay the same. */
export const useMenu = ({ menuRef, fieldRef, isOpen, setIsOpen }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const menu = menuRef.current;
    const field = fieldRef.current;
    const place = () => placeMenu(menu, field);
    // As a popover, it's drawn above everything else, so nothing around it can cut it off
    menu.showPopover();
    place();

    // Closes it if the field is scrolled out of sight
    let wasSeen = false;
    const visibility = new IntersectionObserver(([{ isIntersecting }]) => {
      if (wasSeen && !isIntersecting) setIsOpen(false);
      wasSeen = isIntersecting;
    });
    visibility.observe(field);
    const sizes = new ResizeObserver(place);
    sizes.observe(field);
    window.addEventListener('resize', place);
    // Captures, to include scrolling inside other elements
    window.addEventListener('scroll', place, true);
    return () => {
      visibility.disconnect();
      sizes.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      if (menu.isConnected) menu.hidePopover();
    };
  }, [menuRef, fieldRef, isOpen, setIsOpen]);
};
